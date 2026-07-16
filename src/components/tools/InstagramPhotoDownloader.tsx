"use client";

import { useState } from "react";
import { Download, Search, AlertCircle, Info } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface InstagramResult {
  imageUrl: string;
  thumbnailUrl?: string;
  title?: string;
  author?: string;
}

export function InstagramPhotoDownloader() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<InstagramResult | null>(null);

  const isValidInstagramUrl = (input: string) => {
    return /instagram\.com\/(p|reel|reels|tv)\/[a-zA-Z0-9_-]+/.test(input);
  };

  const handleFetch = async () => {
    setError("");
    setResult(null);

    if (!isValidInstagramUrl(url.trim())) {
      setError("Please enter a valid public Instagram post URL.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/instagram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to fetch Instagram content.");
        return;
      }

      setResult(data);
    } catch {
      setError("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = async (imageUrl: string) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "instagram-photo.jpg";
      link.click();
      URL.revokeObjectURL(link.href);
    } catch {
      window.open(imageUrl, "_blank");
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-amber-200 bg-amber-50/50">
        <div className="flex gap-3">
          <Info className="h-5 w-5 shrink-0 text-amber-600" />
          <div className="text-sm text-amber-800">
            <p className="font-medium">Important Notice</p>
            <p className="mt-1">
              Only download content you own or have explicit permission to use.
              Respect copyright and Instagram&apos;s Terms of Service. This tool
              works with publicly accessible posts only.
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Input
            label="Instagram Post URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://www.instagram.com/p/..."
            className="flex-1"
          />
          <div className="flex items-end">
            <Button
              onClick={handleFetch}
              className="w-full sm:w-auto"
              disabled={loading}
            >
              <Search className="h-4 w-4" />
              {loading ? "Fetching..." : "Get Photo"}
            </Button>
          </div>
        </div>
        {error && (
          <div className="mt-3 flex items-center gap-2 text-sm text-red-500">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}
      </Card>

      {result && (
        <Card>
          {result.title && (
            <p className="mb-2 text-sm font-medium text-foreground">
              {result.title}
            </p>
          )}
          {result.author && (
            <p className="mb-4 text-sm text-muted-foreground">
              by {result.author}
            </p>
          )}
          <div className="overflow-hidden rounded-xl border border-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={result.imageUrl}
              alt="Instagram photo"
              className="w-full"
            />
          </div>
          <Button
            className="mt-4 w-full"
            onClick={() => downloadImage(result.imageUrl)}
          >
            <Download className="h-4 w-4" />
            Download Photo
          </Button>
        </Card>
      )}
    </div>
  );
}
