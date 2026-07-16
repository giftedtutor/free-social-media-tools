import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolPageHeader } from "@/components/tools/ToolCard";
import { ThumbnailMaker } from "@/components/tools/ThumbnailMaker";
import { HashtagGenerator } from "@/components/tools/HashtagGenerator";
import { CaptionGenerator } from "@/components/tools/CaptionGenerator";
import { BioGenerator } from "@/components/tools/BioGenerator";
import { YouTubeThumbnailDownloader } from "@/components/tools/YouTubeThumbnailDownloader";
import { InstagramPhotoDownloader } from "@/components/tools/InstagramPhotoDownloader";
import { VideoDownloader } from "@/components/tools/VideoDownloader";
import { CharacterCounter } from "@/components/tools/CharacterCounter";
import { TextFormatter } from "@/components/tools/TextFormatter";
import { AdUnit } from "@/components/seo/AdSense";
import { JsonLd } from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/metadata";
import { getToolBySlug, tools } from "@/lib/tools-data";
import { SITE_URL } from "@/lib/constants";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const toolComponents: Record<string, React.ComponentType> = {
  "thumbnail-maker": ThumbnailMaker,
  "hashtag-generator": HashtagGenerator,
  "caption-generator": CaptionGenerator,
  "bio-generator": BioGenerator,
  "youtube-thumbnail-downloader": YouTubeThumbnailDownloader,
  "instagram-photo-downloader": InstagramPhotoDownloader,
  "video-downloader": VideoDownloader,
  "character-counter": CharacterCounter,
  "text-formatter": TextFormatter,
};

interface ToolPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  return createMetadata({
    title: tool.name,
    description: tool.longDescription,
    path: `/tools/${tool.slug}`,
    keywords: tool.keywords,
  });
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const ToolComponent = toolComponents[slug];
  if (!ToolComponent) notFound();

  const relatedTools = tools.filter((t) => t.slug !== slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    description: tool.longDescription,
    url: `${SITE_URL}/tools/${tool.slug}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={jsonLd} />
      <ToolPageHeader slug={slug} />

      <div className="mt-8">
        <AdUnit slot={`tool-${slug}`} className="mb-8" />
      </div>

      <div className="mt-4">
        <ToolComponent />
      </div>

      <section className="mt-16 border-t border-border pt-10">
        <h2 className="text-xl font-bold text-foreground">Related Tools</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {relatedTools.map((t) => (
            <Link
              key={t.slug}
              href={`/tools/${t.slug}`}
              className="group rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/30 hover:shadow-md"
            >
              <h3 className="font-semibold text-foreground group-hover:text-primary">
                {t.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                {t.description}
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                Try it <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
