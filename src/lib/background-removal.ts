export async function resizeImageForProcessing(
  imageSrc: string,
  maxSize = 1024
): Promise<string> {
  const img = await loadImage(imageSrc);
  let { width, height } = img;

  if (width > maxSize || height > maxSize) {
    const scale = maxSize / Math.max(width, height);
    width = Math.round(width * scale);
    height = Math.round(height * scale);
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  ctx.drawImage(img, 0, 0, width, height);
  return canvas.toDataURL("image/png");
}

export async function cropImage(
  imageSrc: string,
  crop: { x: number; y: number; width: number; height: number }
): Promise<string> {
  const img = await loadImage(imageSrc);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(crop.width));
  canvas.height = Math.max(1, Math.round(crop.height));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  ctx.drawImage(
    img,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    0,
    0,
    canvas.width,
    canvas.height
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(URL.createObjectURL(blob));
        else reject(new Error("Failed to crop image"));
      },
      "image/png",
      1
    );
  });
}

let modelPreloaded = false;

export async function removeImageBackground(
  imageSrc: string,
  onProgress?: (progress: number) => void
): Promise<string> {
  const { removeBackground, preload } = await import(
    "@imgly/background-removal"
  );

  const config = {
    model: "isnet_quint8" as const,
    device: "cpu" as const,
    proxyToWorker: true,
    rescale: true,
    progress: (_key: string, current: number, total: number) => {
      if (total > 0) {
        onProgress?.(Math.round((current / total) * 100));
      }
    },
    output: {
      format: "image/png" as const,
      quality: 1,
    },
  };

  try {
    if (!modelPreloaded) {
      onProgress?.(5);
      await preload(config);
      modelPreloaded = true;
    }

    onProgress?.(10);
    const preparedSrc = await resizeImageForProcessing(imageSrc);
    onProgress?.(15);

    const blob = await removeBackground(preparedSrc, config);
    return URL.createObjectURL(blob);
  } catch (error) {
    modelPreloaded = false;
    throw error;
  }
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = src;
  });
}

export function revokeObjectUrl(url: string) {
  if (url.startsWith("blob:")) {
    URL.revokeObjectURL(url);
  }
}

export function getBackgroundRemovalErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    if (/webgl|gpu|wasm|ort/i.test(error.message)) {
      return "Your browser couldn't load the AI model. Try refreshing the page or use Chrome/Firefox.";
    }
    if (/fetch|network|load/i.test(error.message)) {
      return "Failed to download the AI model. Check your internet connection and try again.";
    }
    return error.message;
  }
  return "Background removal failed. Try a smaller image with a clear subject on a plain background.";
}
