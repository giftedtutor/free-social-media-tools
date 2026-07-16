"use client";

import { useState } from "react";
import { Download, Search, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /^([a-zA-Z0-9_-]{11})$/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

const THUMBNAIL_SIZES = [
  { key: "maxresdefault", label: "Max Resolution (1280×720)", width: 1280 },
  { key: "sddefault", label: "Standard (640×480)", width: 640 },
  { key: "hqdefault", label: "High Quality (480×360)", width: 480 },
  { key: "mqdefault", label: "Medium Quality (320×180)", width: 320 },
  { key: "default", label: "Default (120×90)", width: 120 },
];

export function YouTubeThumbnailDownloader() {
  const [url, setUrl] = useState("");
  const [videoId, setVideoId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});

  const handleSearch = () => {
    setError("");
    setLoadedImages({});
    const id = extractYouTubeId(url.trim());
    if (!id) {
      setError("Invalid YouTube URL. Please enter a valid video link.");
      setVideoId(null);
      return;
    }
    setVideoId(id);
  };

  const downloadImage = async (thumbUrl: string, filename: string) => {
    try {
      const response = await fetch(thumbUrl);
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      link.click();
      URL.revokeObjectURL(link.href);
    } catch {
      window.open(thumbUrl, "_blank");
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Input
            label="YouTube Video URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=..."
            className="flex-1"
          />
          <div className="flex items-end">
            <Button onClick={handleSearch} className="w-full sm:w-auto">
              <Search className="h-4 w-4" />
              Get Thumbnails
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

      {videoId && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {THUMBNAIL_SIZES.map((size) => {
            const thumbUrl = `https://img.youtube.com/vi/${videoId}/${size.key}.jpg`;
            const isLoaded = loadedImages[size.key] !== false;

            return (
              <Card key={size.key}>
                <h3 className="mb-3 text-sm font-semibold text-foreground">
                  {size.label}
                </h3>
                <div className="overflow-hidden rounded-lg border border-border bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumbUrl}
                    alt={`YouTube thumbnail ${size.label}`}
                    className="w-full"
                    onLoad={() =>
                      setLoadedImages((prev) => ({ ...prev, [size.key]: true }))
                    }
                    onError={() =>
                      setLoadedImages((prev) => ({ ...prev, [size.key]: false }))
                    }
                  />
                </div>
                {isLoaded && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 w-full"
                    onClick={() =>
                      downloadImage(
                        thumbUrl,
                        `youtube-thumbnail-${videoId}-${size.key}.jpg`
                      )
                    }
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </Button>
                )}
                {!isLoaded && loadedImages[size.key] === false && (
                  <p className="mt-3 text-center text-xs text-muted-foreground">
                    Not available in this resolution
                  </p>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
