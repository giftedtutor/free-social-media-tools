"use client";

import type { DownloadOption, MediaResult } from "@/lib/video/types";
import { Download, Music, Image as ImageIcon, Video } from "lucide-react";
import { Card } from "@/components/ui/Card";

function formatDuration(seconds?: number) {
  if (!seconds || seconds <= 0) return null;
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function downloadHref(option: DownloadOption, title: string) {
  const safeName = `${title.slice(0, 48)}.${option.format}`.replace(
    /[^\w.\-]+/g,
    "_"
  );
  if (option.proxied) {
    return `/api/proxy?url=${encodeURIComponent(option.url)}&filename=${encodeURIComponent(safeName)}`;
  }
  return option.url;
}

function KindIcon({ kind }: { kind: DownloadOption["kind"] }) {
  if (kind === "audio") return <Music className="h-4 w-4" />;
  if (kind === "photo") return <ImageIcon className="h-4 w-4" />;
  return <Video className="h-4 w-4" />;
}

export function VideoResultPanel({ result }: { result: MediaResult }) {
  const duration = formatDuration(result.duration);
  const platformLabel =
    result.platform.charAt(0).toUpperCase() + result.platform.slice(1);

  return (
    <Card>
      <div className="flex flex-col gap-4 sm:flex-row">
        {result.thumbnail ? (
          <div className="shrink-0 overflow-hidden rounded-xl border border-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={result.thumbnail}
              alt=""
              className="h-28 w-full object-cover sm:h-24 sm:w-40"
            />
          </div>
        ) : (
          <div className="flex h-28 w-full shrink-0 items-center justify-center rounded-xl bg-secondary sm:h-24 sm:w-40">
            <Video className="h-8 w-8 text-muted-foreground" />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
            {platformLabel}
          </span>
          <h3 className="mt-2 line-clamp-2 text-lg font-semibold text-foreground">
            {result.title}
          </h3>
          {(result.author || duration) && (
            <p className="mt-1 text-sm text-muted-foreground">
              {[result.author, duration].filter(Boolean).join(" · ")}
            </p>
          )}
          {result.options.length > 1 && (
            <p className="mt-1 text-xs text-muted-foreground">
              Qualities listed from low to high
            </p>
          )}
        </div>
      </div>

      <ul className="mt-5 space-y-2">
        {result.options.map((option) => (
          <li key={option.id}>
            <a
              href={downloadHref(option, result.title)}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-4 py-3 transition-all hover:border-primary/40 hover:bg-primary/5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary group-hover:bg-primary/10">
                  <KindIcon kind={option.kind} />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium text-foreground">
                    {option.label}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {option.format.toUpperCase()}
                    {option.quality ? ` · ${option.quality}` : ""}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white opacity-90 transition-opacity group-hover:opacity-100">
                <Download className="h-3.5 w-3.5" />
                Save
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Card>
  );
}
