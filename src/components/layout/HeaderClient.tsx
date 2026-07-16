"use client";

import dynamic from "next/dynamic";

const ToolsMenu = dynamic(
  () => import("./ToolsMenu").then((mod) => mod.ToolsMenu),
  { ssr: false, loading: () => (
    <span className="rounded-lg px-3 py-2 text-sm font-medium text-secondary-foreground">
      Tools
    </span>
  ) }
);

const MobileNav = dynamic(
  () => import("./MobileNav").then((mod) => mod.MobileNav),
  { ssr: false }
);

export { ToolsMenu, MobileNav };
