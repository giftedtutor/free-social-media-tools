"use client";

import { useState, useTransition } from "react";
import { Search, AlertCircle, ShieldAlert, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { VideoResultPanel } from "@/components/tools/VideoResultPanel";
import { PLATFORMS } from "@/lib/video/platforms";
import type { DownloadApiResponse, MediaResult } from "@/lib/video/types";

export function VideoDownloader() {
  const [url, setUrl] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<MediaResult | null>(null);
  const [pending, startTransition] = useTransition();

  const handleDownload = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setResult(null);

    if (!agreed) {
      setError("You must agree to the legal terms before proceeding.");
      return;
    }

    const trimmed = url.trim();
    if (!trimmed) {
      setError("Please paste a video URL.");
      return;
    }

    startTransition(async () => {
      try {
        const response = await fetch("/api/download", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: trimmed }),
        });

        const data = (await response.json()) as DownloadApiResponse;

        if (!data.ok) {
          setError(data.error);
          return;
        }

        setResult(data.result);
      } catch {
        setError("Network error. Please try again later.");
      }
    });
  };

  return (
    <div className="space-y-6">
      <Card className="border-red-200 bg-red-50/50">
        <div className="flex gap-3">
          <ShieldAlert className="h-5 w-5 shrink-0 text-red-600" />
          <div className="text-sm text-red-800">
            <p className="font-semibold">Legal Disclaimer</p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>
                Only download videos you own or have explicit permission to
                save.
              </li>
              <li>
                Downloading copyrighted content without authorization may
                violate copyright laws and platform Terms of Service.
              </li>
              <li>
                This tool is for personal, legal use only — such as saving your
                own content or public domain media.
              </li>
            </ul>
          </div>
        </div>
      </Card>

      <Card>
        <form onSubmit={handleDownload} className="space-y-4">
          <Input
            label="Video URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste YouTube, TikTok, Instagram, Facebook, X, Reddit, Vimeo link..."
            disabled={pending}
          />

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-border accent-primary"
            />
            <span className="text-sm text-muted-foreground">
              I confirm that I own this content or have explicit permission to
              download it, and I agree to use it in compliance with all
              applicable laws and platform terms.
            </span>
          </label>

          <Button
            type="submit"
            disabled={pending || !agreed}
            className="w-full"
          >
            {pending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            {pending ? "Fetching downloads..." : "Get Download Links"}
          </Button>
        </form>

        {error && (
          <div className="mt-3 flex items-center gap-2 text-sm text-red-500">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}
      </Card>

      {result && <VideoResultPanel result={result} />}

      <Card>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Supported Platforms
        </h3>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map((platform) => (
            <span
              key={platform.id}
              className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
              style={{ borderColor: `${platform.color}33` }}
            >
              {platform.name}
            </span>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Paste any public video link — the platform is detected automatically.
          Multiple quality options appear when available.
        </p>
      </Card>
    </div>
  );
}
