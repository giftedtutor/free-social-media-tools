import Link from "next/link";
import { SITE_NAME, SITE_SHORT_NAME } from "@/lib/constants";

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </svg>
  );
}

export function Logo({ size = "default" }: { size?: "default" | "large" }) {
  const iconSize = size === "large" ? "h-10 w-10" : "h-8 w-8";
  const textSize =
    size === "large"
      ? "text-xl sm:text-2xl"
      : "text-sm sm:text-base max-w-[140px] sm:max-w-none leading-tight";

  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${SITE_NAME} home`}>
      <div
        className={`${iconSize} gradient-bg flex items-center justify-center rounded-xl shadow-lg shadow-indigo-500/25 transition-transform group-hover:scale-105`}
        aria-hidden="true"
      >
        <SparkleIcon className="h-1/2 w-1/2 text-white" />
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
