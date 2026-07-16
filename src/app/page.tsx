import Link from "next/link";
import {
  Sparkles,
  Zap,
  Shield,
  Smartphone,
  ArrowRight,
} from "lucide-react";
import { ToolCard } from "@/components/tools/ToolCard";
import { AdUnit } from "@/components/seo/AdSense";
import { tools } from "@/lib/tools-data";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "All tools run instantly in your browser. No sign-up, no waiting.",
  },
  {
    icon: Shield,
    title: "100% Free & Safe",
    description: "Completely free to use. Your data stays in your browser.",
  },
  {
    icon: Smartphone,
    title: "Fully Responsive",
    description: "Works perfectly on desktop, tablet, and mobile devices.",
  },
  {
    icon: Sparkles,
    title: "Professional Quality",
    description: "Create content that stands out with our polished tools.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50" />
          <div className="absolute -top-40 -right-40 hidden h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl sm:block" />
          <div className="absolute -bottom-40 -left-40 hidden h-80 w-80 rounded-full bg-purple-200/30 blur-3xl sm:block" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-28 lg:px-8">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-800">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Free Social Media Tools for Creators
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Create, Generate & Download
              <br />
              <span className="text-indigo-700">Social Media Content</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Professional-grade tools to design thumbnails, generate hashtags,
              captions, bios, and download media — all free, no account required.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/tools/thumbnail-maker"
                className="gradient-bg inline-flex items-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40 hover:brightness-110"
              >
                Start Creating
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                href="/tools/hashtag-generator"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Generate Hashtags
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ad Unit */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AdUnit slot="home-top" className="mb-8" />
      </div>

      {/* Tools Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 [content-visibility:auto]">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            All Social Media Tools
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Everything you need to create and grow your social presence
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border bg-card [content-visibility:auto]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Why Choose CS Free Social Media Tools?
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Built for creators who demand quality and speed
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="gradient-bg mx-auto flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg shadow-indigo-500/20">
                  <feature.icon className="h-7 w-7 text-white" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="gradient-bg relative overflow-hidden rounded-3xl px-8 py-16 text-center shadow-xl shadow-indigo-500/20 sm:px-16">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
          <h2 className="relative text-3xl font-bold text-white sm:text-4xl">
            Ready to Level Up Your Content?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/95">
            Join thousands of creators using CS Free Social Media Tools to streamline their
            social media workflow.
          </p>
          <Link
            href="/tools/thumbnail-maker"
            className="relative mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-indigo-600 shadow-lg transition-all hover:bg-indigo-50"
          >
            Get Started Free
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
