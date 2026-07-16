"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";

const CONSENT_KEY = "cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(CONSENT_KEY)) return;

    let shown = false;
    const showBanner = () => {
      if (shown) return;
      shown = true;
      setVisible(true);
    };

    const timer = window.setTimeout(showBanner, 10000);
    const onScroll = () => showBanner();

    window.addEventListener("scroll", onScroll, { once: true, passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const accept = () => {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem(CONSENT_KEY, "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[100] p-4 sm:p-6"
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-2xl sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <p id="cookie-consent-title" className="text-sm font-medium text-foreground">
            We use cookies
          </p>
          <p id="cookie-consent-desc" className="mt-1 text-sm text-muted-foreground">
            We use cookies and similar technologies, including Google AdSense,
            to serve ads and analyze traffic. By clicking Accept, you consent to
            our use of cookies. See our{" "}
            <Link href="/cookie-policy" className="font-medium text-indigo-700 underline hover:text-indigo-900">
              Cookie Policy
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="font-medium text-indigo-700 underline hover:text-indigo-900">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button variant="outline" size="sm" onClick={decline}>
            Decline
          </Button>
          <Button size="sm" onClick={accept}>
            Accept
          </Button>
          <button
            onClick={decline}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary sm:hidden"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
