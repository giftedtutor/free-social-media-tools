"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import {
  Download,
  RefreshCw,
  Upload,
  Trash2,
  Eraser,
  Plus,
  ImageIcon,
  Loader2,
  Crop,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import {
  removeImageBackground,
  loadImage,
  revokeObjectUrl,
  getBackgroundRemovalErrorMessage,
} from "@/lib/background-removal";
import { ImageCropper } from "@/components/tools/ImageCropper";

const PRESETS = [
  { label: "YouTube (1280×720)", width: 1280, height: 720 },
  { label: "Instagram Square (1080×1080)", width: 1080, height: 1080 },
  { label: "Instagram Story (1080×1920)", width: 1080, height: 1920 },
  { label: "Twitter/X (1200×675)", width: 1200, height: 675 },
  { label: "Facebook (1200×630)", width: 1200, height: 630 },
];

const COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#06b6d4",
  "#1e293b",
  "#ffffff",
];

interface BackgroundImageState {
  src: string;
  fit: "cover" | "contain";
  opacity: number;
  bgRemoved: boolean;
}

interface OverlayImageState {
  id: string;
  src: string;
  x: number;
  y: number;
  scale: number;
  opacity: number;
  bgRemoved: boolean;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(" ");
  let line = "";
  let currentY = y - (words.length > 3 ? lineHeight : 0);

  for (const word of words) {
    const testLine = line + word + " ";
    if (ctx.measureText(testLine).width > maxWidth && line !== "") {
      ctx.fillText(line.trim(), x, currentY);
      line = word + " ";
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number,
  opacity: number
) {
  const imgRatio = img.width / img.height;
  const canvasRatio = width / height;
  let drawWidth = width;
  let drawHeight = height;
  let offsetX = 0;
  let offsetY = 0;

  if (imgRatio > canvasRatio) {
    drawHeight = height;
    drawWidth = height * imgRatio;
    offsetX = (width - drawWidth) / 2;
  } else {
    drawWidth = width;
    drawHeight = width / imgRatio;
    offsetY = (height - drawHeight) / 2;
  }

  ctx.globalAlpha = opacity;
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  ctx.globalAlpha = 1;
}

function drawImageContain(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number,
  opacity: number
) {
  const imgRatio = img.width / img.height;
  const canvasRatio = width / height;
  let drawWidth = width;
  let drawHeight = height;

  if (imgRatio > canvasRatio) {
    drawWidth = width;
    drawHeight = width / imgRatio;
  } else {
    drawHeight = height;
    drawWidth = height * imgRatio;
  }

  const offsetX = (width - drawWidth) / 2;
  const offsetY = (height - drawHeight) / 2;

  ctx.globalAlpha = opacity;
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  ctx.globalAlpha = 1;
}

export function ThumbnailMaker() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bgFileRef = useRef<HTMLInputElement>(null);
  const overlayFileRef = useRef<HTMLInputElement>(null);

  const [preset, setPreset] = useState(0);
  const [bgColor, setBgColor] = useState("#6366f1");
  const [textColor, setTextColor] = useState("#ffffff");
  const [title, setTitle] = useState("Your Title Here");
  const [subtitle, setSubtitle] = useState("Subtitle text");
  const [fontSize, setFontSize] = useState(72);

  const [bgImage, setBgImage] = useState<BackgroundImageState | null>(null);
  const [overlayImages, setOverlayImages] = useState<OverlayImageState[]>([]);
  const [removingBgFor, setRemovingBgFor] = useState<string | null>(null);
  const [bgRemovalProgress, setBgRemovalProgress] = useState(0);
  const [bgRemovalError, setBgRemovalError] = useState("");
  const [modelLoading, setModelLoading] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [cropTarget, setCropTarget] = useState<{
    type: "background" | "overlay";
    id?: string;
    src: string;
  } | null>(null);

  const draw = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const { width, height } = PRESETS[preset];
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setIsDrawing(true);

    try {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);

      if (bgImage) {
        try {
          const img = await loadImage(bgImage.src);
          if (bgImage.fit === "cover") {
            drawImageCover(ctx, img, width, height, bgImage.opacity);
          } else {
            drawImageContain(ctx, img, width, height, bgImage.opacity);
          }
        } catch {
          // Skip broken background image
        }
      }

      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "rgba(0,0,0,0)");
      gradient.addColorStop(1, "rgba(0,0,0,0.45)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      for (const overlay of overlayImages) {
        try {
          const img = await loadImage(overlay.src);
          const maxDim = Math.min(width, height) * overlay.scale;
          const aspect = img.width / img.height;
          const drawWidth = aspect >= 1 ? maxDim : maxDim * aspect;
          const drawHeight = aspect >= 1 ? maxDim / aspect : maxDim;
          const x = (overlay.x / 100) * width - drawWidth / 2;
          const y = (overlay.y / 100) * height - drawHeight / 2;

          ctx.globalAlpha = overlay.opacity;
          ctx.drawImage(img, x, y, drawWidth, drawHeight);
          ctx.globalAlpha = 1;
        } catch {
          // Skip broken overlay
        }
      }

      ctx.fillStyle = textColor;
      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";

      ctx.font = `bold ${fontSize}px Inter, system-ui, sans-serif`;
      const maxWidth = width - 80;
      wrapText(ctx, title, 40, height - 120, maxWidth, fontSize + 10);

      ctx.font = `500 ${Math.round(fontSize * 0.45)}px Inter, system-ui, sans-serif`;
      ctx.globalAlpha = 0.85;
      wrapText(
        ctx,
        subtitle,
        40,
        height - 40,
        maxWidth,
        Math.round(fontSize * 0.55)
      );
      ctx.globalAlpha = 1;
    } finally {
      setIsDrawing(false);
    }
  }, [
    preset,
    bgColor,
    textColor,
    title,
    subtitle,
    fontSize,
    bgImage,
    overlayImages,
  ]);

  useEffect(() => {
    draw();
  }, [draw]);

  useEffect(() => {
    let cancelled = false;
    setModelLoading(true);
    import("@imgly/background-removal")
      .then(({ preload }) =>
        preload({
          model: "isnet_quint8",
          device: "cpu",
          proxyToWorker: true,
        })
      )
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setModelLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleFileUpload = (
    file: File,
    type: "background" | "overlay"
  ) => {
    const src = URL.createObjectURL(file);
    if (type === "background") {
      if (bgImage) revokeObjectUrl(bgImage.src);
      setBgImage({ src, fit: "cover", opacity: 1, bgRemoved: false });
    } else {
      setOverlayImages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          src,
          x: 75,
          y: 50,
          scale: 0.5,
          opacity: 1,
          bgRemoved: false,
        },
      ]);
    }
  };

  const handleRemoveBackground = async (
    target: "background" | string,
    src: string
  ) => {
    setRemovingBgFor(target);
    setBgRemovalProgress(0);
    setBgRemovalError("");

    try {
      const newSrc = await removeImageBackground(src, setBgRemovalProgress);

      if (target === "background") {
        setBgImage((prev) => {
          if (prev) revokeObjectUrl(prev.src);
          return prev ? { ...prev, src: newSrc, bgRemoved: true } : null;
        });
      } else {
        setOverlayImages((prev) =>
          prev.map((img) => {
            if (img.id === target) {
              revokeObjectUrl(img.src);
              return { ...img, src: newSrc, bgRemoved: true };
            }
            return img;
          })
        );
      }
    } catch (error) {
      setBgRemovalError(getBackgroundRemovalErrorMessage(error));
    } finally {
      setRemovingBgFor(null);
      setBgRemovalProgress(0);
    }
  };

  const handleCropApply = (croppedSrc: string) => {
    if (!cropTarget) return;

    if (cropTarget.type === "background") {
      setBgImage((prev) => {
        if (prev) revokeObjectUrl(prev.src);
        return prev
          ? { ...prev, src: croppedSrc, bgRemoved: false }
          : { src: croppedSrc, fit: "cover", opacity: 1, bgRemoved: false };
      });
    } else if (cropTarget.id) {
      setOverlayImages((prev) =>
        prev.map((img) => {
          if (img.id === cropTarget.id) {
            revokeObjectUrl(img.src);
            return { ...img, src: croppedSrc, bgRemoved: false };
          }
          return img;
        })
      );
    }

    setCropTarget(null);
  };

  const downloadTransparentPng = (src: string, filename: string) => {
    const link = document.createElement("a");
    link.download = filename;
    link.href = src;
    link.click();
  };

  const removeBgImage = () => {
    if (bgImage) {
      revokeObjectUrl(bgImage.src);
      setBgImage(null);
    }
  };

  const removeOverlay = (id: string) => {
    setOverlayImages((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) revokeObjectUrl(item.src);
      return prev.filter((i) => i.id !== id);
    });
  };

  const updateOverlay = (
    id: string,
    updates: Partial<Omit<OverlayImageState, "id">>
  ) => {
    setOverlayImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, ...updates } : img))
    );
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "thumbnail.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const isRemoving = removingBgFor !== null;

  return (
    <div className="space-y-6">
      {cropTarget && (
        <ImageCropper
          imageSrc={cropTarget.src}
          onApply={handleCropApply}
          onCancel={() => setCropTarget(null)}
        />
      )}

      {modelLoading && (
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm text-indigo-700">
          Loading AI background removal model… (first visit only)
        </div>
      )}

      {bgRemovalError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {bgRemovalError}
          <button
            type="button"
            className="ml-2 underline"
            onClick={() => setBgRemovalError("")}
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <h2 className="mb-4 text-lg font-semibold">Customize</h2>
            <div className="space-y-4">
              <Select
                label="Size Preset"
                value={String(preset)}
                onChange={(e) => setPreset(Number(e.target.value))}
                options={PRESETS.map((p, i) => ({
                  value: String(i),
                  label: p.label,
                }))}
              />
              <Input
                label="Title Text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter title..."
              />
              <Input
                label="Subtitle Text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Enter subtitle..."
              />
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Font Size: {fontSize}px
                </label>
                <input
                  type="range"
                  min={32}
                  max={120}
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Background Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setBgColor(c)}
                      className={`h-8 w-8 rounded-lg border-2 transition-transform hover:scale-110 ${
                        bgColor === c
                          ? "border-primary ring-2 ring-primary/30"
                          : "border-border"
                      }`}
                      style={{ backgroundColor: c }}
                      aria-label={`Color ${c}`}
                    />
                  ))}
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Text Color
                </label>
                <div className="flex flex-wrap gap-2">
                  {["#ffffff", "#000000", "#fbbf24", "#f472b6"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setTextColor(c)}
                      className={`h-8 w-8 rounded-lg border-2 transition-transform hover:scale-110 ${
                        textColor === c
                          ? "border-primary ring-2 ring-primary/30"
                          : "border-border"
                      }`}
                      style={{ backgroundColor: c }}
                      aria-label={`Text color ${c}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Background Image */}
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Background Image</h2>
              {bgImage && (
                <button
                  type="button"
                  onClick={removeBgImage}
                  className="text-sm text-red-500 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            <input
              ref={bgFileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileUpload(file, "background");
                e.target.value = "";
              }}
            />

            {!bgImage ? (
              <button
                type="button"
                onClick={() => bgFileRef.current?.click()}
                className="flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed border-border py-8 transition-colors hover:border-primary/50 hover:bg-secondary/50"
              >
                <Upload className="h-8 w-8 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">
                  Upload background image
                </span>
              </button>
            ) : (
              <div className="space-y-4">
                <div className="overflow-hidden rounded-xl border border-border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={bgImage.src}
                    alt="Background preview"
                    className="h-32 w-full object-cover"
                  />
                </div>
                {bgImage.bgRemoved && (
                  <span className="inline-block rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
                    Background removed
                  </span>
                )}
                <Select
                  label="Fit Mode"
                  value={bgImage.fit}
                  onChange={(e) =>
                    setBgImage((prev) =>
                      prev
                        ? {
                            ...prev,
                            fit: e.target.value as "cover" | "contain",
                          }
                        : null
                    )
                  }
                  options={[
                    { value: "cover", label: "Cover (fill)" },
                    { value: "contain", label: "Contain (fit)" },
                  ]}
                />
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Opacity: {Math.round(bgImage.opacity * 100)}%
                  </label>
                  <input
                    type="range"
                    min={0.1}
                    max={1}
                    step={0.05}
                    value={bgImage.opacity}
                    onChange={(e) =>
                      setBgImage((prev) =>
                        prev
                          ? { ...prev, opacity: Number(e.target.value) }
                          : null
                      )
                    }
                    className="w-full accent-primary"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCropTarget({
                        type: "background",
                        src: bgImage.src,
                      })
                    }
                  >
                    <Crop className="h-4 w-4" />
                    Crop
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={isRemoving}
                    onClick={() =>
                      handleRemoveBackground("background", bgImage.src)
                    }
                  >
                    {removingBgFor === "background" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Eraser className="h-4 w-4" />
                    )}
                    Remove BG
                  </Button>
                  {bgImage.bgRemoved && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        downloadTransparentPng(
                          bgImage.src,
                          "background-transparent.png"
                        )
                      }
                    >
                      <Download className="h-4 w-4" />
                      Save PNG
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => bgFileRef.current?.click()}
                  >
                    <Upload className="h-4 w-4" />
                    Replace
                  </Button>
                </div>
              </div>
            )}
          </Card>

          {/* Overlay Images */}
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Overlay Images</h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() => overlayFileRef.current?.click()}
              >
                <Plus className="h-4 w-4" />
                Add Image
              </Button>
            </div>

            <input
              ref={overlayFileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileUpload(file, "overlay");
                e.target.value = "";
              }}
            />

            {overlayImages.length === 0 ? (
              <div className="flex flex-col items-center gap-2 rounded-xl border-2 border-dashed border-border py-8 text-center">
                <ImageIcon className="h-8 w-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Add photos, logos, or cutouts on top of your thumbnail
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => overlayFileRef.current?.click()}
                >
                  <Upload className="h-4 w-4" />
                  Upload Image
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {overlayImages.map((overlay, index) => (
                  <div
                    key={overlay.id}
                    className="rounded-xl border border-border p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm font-medium">
                        Image {index + 1}
                        {overlay.bgRemoved && (
                          <span className="ml-2 rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">
                            No BG
                          </span>
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeOverlay(overlay.id)}
                        className="text-red-500 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div
                      className="mb-3 overflow-hidden rounded-lg border border-border bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZWVlIi8+PHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9IiNlZWUiLz48L3N2Zz4=')]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={overlay.src}
                        alt={`Overlay ${index + 1}`}
                        className="mx-auto h-24 object-contain"
                      />
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="mb-1 block text-xs font-medium">
                          Horizontal: {overlay.x}%
                        </label>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={overlay.x}
                          onChange={(e) =>
                            updateOverlay(overlay.id, {
                              x: Number(e.target.value),
                            })
                          }
                          className="w-full accent-primary"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium">
                          Vertical: {overlay.y}%
                        </label>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={overlay.y}
                          onChange={(e) =>
                            updateOverlay(overlay.id, {
                              y: Number(e.target.value),
                            })
                          }
                          className="w-full accent-primary"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium">
                          Size: {Math.round(overlay.scale * 100)}%
                        </label>
                        <input
                          type="range"
                          min={0.1}
                          max={1.5}
                          step={0.05}
                          value={overlay.scale}
                          onChange={(e) =>
                            updateOverlay(overlay.id, {
                              scale: Number(e.target.value),
                            })
                          }
                          className="w-full accent-primary"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium">
                          Opacity: {Math.round(overlay.opacity * 100)}%
                        </label>
                        <input
                          type="range"
                          min={0.1}
                          max={1}
                          step={0.05}
                          value={overlay.opacity}
                          onChange={(e) =>
                            updateOverlay(overlay.id, {
                              opacity: Number(e.target.value),
                            })
                          }
                          className="w-full accent-primary"
                        />
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setCropTarget({
                            type: "overlay",
                            id: overlay.id,
                            src: overlay.src,
                          })
                        }
                      >
                        <Crop className="h-4 w-4" />
                        Crop
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        disabled={isRemoving}
                        onClick={() =>
                          handleRemoveBackground(overlay.id, overlay.src)
                        }
                      >
                        {removingBgFor === overlay.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Eraser className="h-4 w-4" />
                        )}
                        Remove BG
                      </Button>
                      {overlay.bgRemoved && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            downloadTransparentPng(
                              overlay.src,
                              `cutout-${index + 1}.png`
                            )
                          }
                        >
                          <Download className="h-4 w-4" />
                          Save PNG
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <Card className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="mb-4 text-lg font-semibold">Preview</h2>
          <div className="overflow-hidden rounded-xl border border-border bg-muted">
            <canvas
              ref={canvasRef}
              className="w-full"
              style={{
                aspectRatio: `${PRESETS[preset].width}/${PRESETS[preset].height}`,
              }}
            />
          </div>

          {isRemoving && (
            <div className="mt-4 rounded-xl bg-indigo-50 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-indigo-700">
                <Loader2 className="h-4 w-4 animate-spin" />
                Removing background… {bgRemovalProgress}%
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-indigo-100">
                <div
                  className="h-full rounded-full bg-indigo-500 transition-all"
                  style={{ width: `${bgRemovalProgress}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-indigo-600">
                AI model runs locally in your browser. First run may take a
                moment to load.
              </p>
            </div>
          )}

          <div className="mt-4 flex gap-3">
            <Button
              onClick={draw}
              variant="secondary"
              className="flex-1"
              disabled={isDrawing}
            >
              {isDrawing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
              Refresh
            </Button>
            <Button onClick={handleDownload} className="flex-1">
              <Download className="h-4 w-4" />
              Download PNG
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
