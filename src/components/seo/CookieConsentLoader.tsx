"use client";

import dynamic from "next/dynamic";

const CookieConsent = dynamic(
  () =>
    import("@/components/seo/CookieConsent").then((mod) => mod.CookieConsent),
  { ssr: false }
);

export function CookieConsentLoader() {
  return <CookieConsent />;
}
