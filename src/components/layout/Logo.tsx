import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SITE_NAME, SITE_SHORT_NAME } from "@/lib/constants";

export function Logo({ size = "default" }: { size?: "default" | "large" }) {
  const iconSize = size === "large" ? "h-10 w-10" : "h-8 w-8";
  const textSize = size === "large" ? "text-xl sm:text-2xl" : "text-sm sm:text-base max-w-[140px] sm:max-w-none leading-tight";

  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${SITE_NAME} home`}>
      <div
        className={`${iconSize} gradient-bg flex items-center justify-center rounded-xl shadow-lg shadow-indigo-500/25 transition-transform group-hover:scale-105`}
        aria-hidden="true"
      >
        <Sparkles className="h-1/2 w-1/2 text-white" />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`${textSize} font-bold tracking-tight gradient-text`}>
          {size === "large" ? SITE_NAME : SITE_SHORT_NAME}
        </span>
        <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
          Free Tools
        </span>
      </div>
    </Link>
  );
}
