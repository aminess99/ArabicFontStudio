import type { Font } from "@shared/schema";

const loadedFaces = new Map<string, Promise<string>>();

// Registers a font file under a family name private to the drawing tools.
export function loadFontFace(font: Font): Promise<string> {
  const family = `xf-tool-${font.id}`;
  if (!loadedFaces.has(family)) {
    const url = font.fileUrl.split("/").map((part) => encodeURIComponent(part)).join("/");
    loadedFaces.set(family, new FontFace(family, `url("${url}")`).load().then((face) => {
      document.fonts.add(face);
      return family;
    }));
  }
  return loadedFaces.get(family)!;
}

export function saveCanvas(canvas: HTMLCanvasElement, fileName: string, type: "image/png" | "image/jpeg" = "image/png") {
  canvas.toBlob((blob) => {
    if (!blob) return;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }, type, 0.92);
}
