"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { X, Check, Crop } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { loadImage, cropImage } from "@/lib/background-removal";

type AspectRatio = "free" | "1:1" | "16:9" | "4:3" | "9:16";

interface ImageCropperProps {
  imageSrc: string;
  onApply: (croppedSrc: string) => void;
  onCancel: () => void;
}

interface CropRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

const ASPECT_OPTIONS: { value: AspectRatio; label: string; ratio: number | null }[] = [
  { value: "free", label: "Free", ratio: null },
  { value: "1:1", label: "1:1", ratio: 1 },
  { value: "16:9", label: "16:9", ratio: 16 / 9 },
  { value: "4:3", label: "4:3", ratio: 4 / 3 },
  { value: "9:16", label: "9:16", ratio: 9 / 16 },
];

export function ImageCropper({ imageSrc, onApply, onCancel }: ImageCropperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [aspect, setAspect] = useState<AspectRatio>("free");
  const [crop, setCrop] = useState<CropRect>({ x: 10, y: 10, w: 80, h: 80 });
  const [imageSize, setImageSize] = useState({ w: 0, h: 0 });
  const [applying, setApplying] = useState(false);
  const dragRef = useRef<{
    mode: "move" | "resize";
    startX: number;
    startY: number;
    startCrop: CropRect;
    handle?: string;
  } | null>(null);

  useEffect(() => {
    loadImage(imageSrc).then((img) => {
      setImageSize({ w: img.width, h: img.height });
    });
  }, [imageSrc]);

  const getAspectRatio = useCallback(() => {
    return ASPECT_OPTIONS.find((o) => o.value === aspect)?.ratio ?? null;
  }, [aspect]);

  const clampCrop = useCallback((rect: CropRect): CropRect => {
    let { x, y, w, h } = rect;
    w = Math.max(10, Math.min(100, w));
    h = Math.max(10, Math.min(100, h));
    x = Math.max(0, Math.min(100 - w, x));
    y = Math.max(0, Math.min(100 - h, y));
    return { x, y, w, h };
  }, []);

  const handleAspectChange = (value: AspectRatio) => {
    setAspect(value);
    const ratio = ASPECT_OPTIONS.find((o) => o.value === value)?.ratio;
    if (ratio && containerRef.current) {
      const containerRatio =
        containerRef.current.clientWidth / containerRef.current.clientHeight;
      setCrop((prev) => {
        let w = prev.w;
        let h = (w / ratio) * containerRatio;
        if (h > 90) {
          h = 90;
          w = (h * ratio) / containerRatio;
        }
        return clampCrop({ x: (100 - w) / 2, y: (100 - h) / 2, w, h });
      });
    }
  };

  const handlePointerDown = (
    e: React.PointerEvent,
    mode: "move" | "resize",
    handle?: string
  ) => {
    e.preventDefault();
    e.stopPropagation();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      mode,
      startX: e.clientX,
      startY: e.clientY,
      startCrop: { ...crop },
      handle,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const drag = dragRef.current;
    const container = containerRef.current;
    if (!drag || !container) return;

    const rect = container.getBoundingClientRect();
    const dx = ((e.clientX - drag.startX) / rect.width) * 100;
    const dy = ((e.clientY - drag.startY) / rect.height) * 100;
    const ratio = getAspectRatio();

    if (drag.mode === "move") {
      setCrop(
        clampCrop({
          ...drag.startCrop,
          x: drag.startCrop.x + dx,
          y: drag.startCrop.y + dy,
        })
      );
      return;
    }

    let { x, y, w, h } = drag.startCrop;
    const handle = drag.handle || "se";

    if (handle.includes("e")) w = drag.startCrop.w + dx;
    if (handle.includes("w")) {
      w = drag.startCrop.w - dx;
      x = drag.startCrop.x + dx;
    }
    if (handle.includes("s")) h = drag.startCrop.h + dy;
    if (handle.includes("n")) {
      h = drag.startCrop.h - dy;
      y = drag.startCrop.y + dy;
    }

    if (ratio) {
      const containerRatio = rect.width / rect.height;
      h = (w / ratio) * containerRatio;
      if (handle.includes("n")) y = drag.startCrop.y + drag.startCrop.h - h;
    }

    setCrop(clampCrop({ x, y, w, h }));
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const applyCrop = async () => {
    if (!imageSize.w || !imageSize.h) return;
    setApplying(true);
    try {
      const cropped = await cropImage(imageSrc, {
        x: (crop.x / 100) * imageSize.w,
        y: (crop.y / 100) * imageSize.h,
        width: (crop.w / 100) * imageSize.w,
        height: (crop.h / 100) * imageSize.h,
      });
      onApply(cropped);
    } finally {
      setApplying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-card p-5 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <Crop className="h-5 w-5" />
            Crop Image
          </h3>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-1.5 hover:bg-secondary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {ASPECT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleAspectChange(opt.value)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                aspect === opt.value
                  ? "gradient-bg text-white"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div
          ref={containerRef}
          className="relative mx-auto aspect-video max-h-[50vh] w-full select-none overflow-hidden rounded-xl bg-black"
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt="Crop preview"
            className="h-full w-full object-contain"
            draggable={false}
          />

          <div
            className="absolute border-2 border-white"
            style={{
              left: `${crop.x}%`,
              top: `${crop.y}%`,
              width: `${crop.w}%`,
              height: `${crop.h}%`,
              boxShadow: "0 0 0 9999px rgba(0,0,0,0.55)",
              cursor: "move",
            }}
            onPointerDown={(e) => handlePointerDown(e, "move")}
          >
            {(["nw", "ne", "sw", "se"] as const).map((handle) => (
              <div
                key={handle}
                className={`absolute h-4 w-4 rounded-full border-2 border-white bg-primary ${
                  handle === "nw"
                    ? "-left-2 -top-2 cursor-nw-resize"
                    : handle === "ne"
                      ? "-right-2 -top-2 cursor-ne-resize"
                      : handle === "sw"
                        ? "-bottom-2 -left-2 cursor-sw-resize"
                        : "-bottom-2 -right-2 cursor-se-resize"
                }`}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  handlePointerDown(e, "resize", handle);
                }}
              />
            ))}
          </div>
        </div>

        <p className="mt-3 text-xs text-muted-foreground">
          Drag the box to move. Drag corners to resize.
        </p>

        <div className="mt-4 flex gap-3">
          <Button variant="outline" className="flex-1" onClick={onCancel}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={applyCrop} disabled={applying}>
            <Check className="h-4 w-4" />
            {applying ? "Applying..." : "Apply Crop"}
          </Button>
        </div>
      </div>
    </div>
  );
}
