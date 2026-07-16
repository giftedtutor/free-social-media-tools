import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { tools } from "@/lib/tools-data";

const MOBILE_TOOL_LIMIT = 4;

export function HomeToolsGrid() {
  return (
    <>
      <div className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {tools.map((tool, index) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className={`group rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30 sm:p-6 ${
              index >= MOBILE_TOOL_LIMIT ? "hidden sm:block" : ""
            }`}
          >
            <h3 className="font-semibold text-foreground group-hover:text-primary">
              {tool.name}
            </h3>
            <p className="mt-1 hidden text-sm text-muted-foreground line-clamp-2 sm:block">
              {tool.description}
            </p>
            <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-indigo-700 sm:mt-3">
              Open tool
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-6 text-center sm:hidden">
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground"
        >
          View all {tools.length} tools
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}
