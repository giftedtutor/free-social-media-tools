import Script from "next/script";
import { ADSENSE_CLIENT_ID } from "@/lib/constants";

export function AdSenseScript() {
  if (
    !ADSENSE_CLIENT_ID ||
    ADSENSE_CLIENT_ID === "ca-pub-XXXXXXXXXXXXXXXX"
  ) {
    return null;
  }

  return (
    <Script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}

interface AdUnitProps {
  slot: string;
  format?: "auto" | "rectangle" | "horizontal" | "vertical";
  className?: string;
}

export function AdUnit({
  slot,
  format = "auto",
  className = "",
}: AdUnitProps) {
  if (
    !ADSENSE_CLIENT_ID ||
    ADSENSE_CLIENT_ID === "ca-pub-XXXXXXXXXXXXXXXX"
  ) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl border border-dashed border-border bg-muted/50 py-8 text-sm text-muted-foreground ${className}`}
      >
        Advertisement
      </div>
    );
  }

  return (
    <div className={className}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
