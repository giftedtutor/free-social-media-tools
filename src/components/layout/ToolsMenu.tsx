"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { tools } from "@/lib/tools-data";

export function ToolsMenu() {
  const [toolsOpen, setToolsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        id="tools-menu-button"
        aria-haspopup="true"
        aria-expanded={toolsOpen}
        aria-controls="tools-menu"
        onClick={() => setToolsOpen(!toolsOpen)}
        onBlur={() => setTimeout(() => setToolsOpen(false), 150)}
        className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary hover:text-foreground"
      >
        Tools
        <ChevronDown
          className={`h-4 w-4 transition-transform ${toolsOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {toolsOpen && (
        <div
          id="tools-menu"
          role="menu"
          aria-labelledby="tools-menu-button"
          className="absolute right-0 top-full mt-1 w-72 rounded-xl border border-border bg-card p-2 shadow-xl"
        >
          {tools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              role="menuitem"
              className="block rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-secondary"
              onClick={() => setToolsOpen(false)}
            >
              <span className="font-medium text-foreground">{tool.name}</span>
              <span className="mt-0.5 block text-xs text-muted-foreground line-clamp-1">
                {tool.description}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
