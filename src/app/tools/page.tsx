import type { Metadata } from "next";
import { ToolCard } from "@/components/tools/ToolCard";
import { createMetadata } from "@/lib/metadata";
import { tools } from "@/lib/tools-data";

export const metadata: Metadata = createMetadata({
  title: "All Tools",
  description:
    "Browse all free social media tools — thumbnail maker, hashtag generator, caption generator, video downloader, and more.",
  path: "/tools",
  keywords: ["social media tools list", "free online tools"],
});

export default function ToolsIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          All Social Media Tools
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">
          Free professional tools for creators — pick one and start instantly.
        </p>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </div>
  );
}
