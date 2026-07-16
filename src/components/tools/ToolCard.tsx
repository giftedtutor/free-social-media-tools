import Link from "next/link";
import {
  ImagePlus,
  Hash,
  MessageSquareText,
  UserRound,
  Video,
  Camera,
  Download,
  Type,
  AlignLeft,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { getToolBySlug, type Tool } from "@/lib/tools-data";

const iconMap: Record<string, LucideIcon> = {
  ImagePlus,
  Hash,
  MessageSquareText,
  UserRound,
  Youtube: Video,
  Instagram: Camera,
  Download,
  Type,
  AlignLeft,
};

interface ToolCardProps {
  tool: Tool;
}

export function ToolCard({ tool }: ToolCardProps) {
  const Icon = iconMap[tool.icon] || Download;

  return (
    <Link href={`/tools/${tool.slug}`}>
      <Card hover className="group h-full">
        <div className="flex items-start gap-4">
          <div className="gradient-bg flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-md shadow-indigo-500/20 transition-transform group-hover:scale-110">
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {tool.name}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground line-clamp-2">
              {tool.description}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
              Try it free <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}

interface ToolPageHeaderProps {
  slug: string;
}

export function ToolPageHeader({ slug }: ToolPageHeaderProps) {
  const tool = getToolBySlug(slug);
  if (!tool) return null;

  const Icon = iconMap[tool.icon] || Download;

  return (
    <div className="text-center">
      <div className="gradient-bg mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg shadow-indigo-500/25">
        <Icon className="h-8 w-8 text-white" />
      </div>
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {tool.name}
      </h1>
      <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">
        {tool.longDescription}
      </p>
    </div>
  );
}
