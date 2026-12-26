export const MAX_IMAGE_PIXELS = 40_000_000; // 40 megapixels
export const MAX_IMAGE_FILE_BYTES = 50 * 1024 * 1024; // 50 MB

export function assertImageLimits(file: File, width: number, height: number) {
  if (file.size > MAX_IMAGE_FILE_BYTES) {
    throw new Error(`File too large (${(file.size / (1024 * 1024)).toFixed(0)} MB). Maximum is 50 MB.`);
  }
  if (width * height > MAX_IMAGE_PIXELS) {
    throw new Error(`Image too large (${width}×${height}). Maximum is 40 megapixels.`);
  }
}

export function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      try {
        assertImageLimits(file, img.width, img.height);
        resolve(img);
      } catch (e) {
        reject(e);
      }
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Failed to load image')); };
    img.src = url;
  });
}

export function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(b => b ? resolve(b) : reject(new Error('Failed to create blob')), type, quality);
  });
}
