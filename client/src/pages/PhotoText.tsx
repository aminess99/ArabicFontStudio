import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Download, ImagePlus, Plus, Trash2 } from "lucide-react";
import type { Font } from "@shared/schema";
import { ArabicToolPage } from "@/components/ArabicToolPage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { loadFontFace, saveCanvas } from "@/lib/toolFonts";
import { photoTextPage, textToImagePage } from "@/lib/toolPages";
import { getCanonicalFontSlug } from "@/lib/slugify";

// Openly licensed fonts that stay readable over a photo, shown first.
const SUGGESTED = ["rakkas", "lalezar-regular", "a-moshref-thulth", "aref-ruqaa", "katibeh", "jomhuria", "gulzar", "reem-kufi", "cairo-bold", "tajawal-bold", "almarai-bold", "changa", "vibes", "mikhak-bold", "baloo-bhaijaan-2", "amiri-bold"];
// Phones refuse to draw on canvases much larger than this.
const MAX_SIDE = 2400;
const SWATCHES = ["#ffffff", "#111111", "#e56851", "#f2c14e", "#1f7a5c", "#1d4ed8"];

type Effect = "none" | "shadow" | "outline" | "box";
type Layer = { id: number; text: string; fontId: string; size: number; color: string; effect: Effect; effectColor: string; rotate: number; x: number; y: number };
type Box = { id: number; x: number; y: number; width: number; height: number; angle: number };

const EFFECTS: Array<{ id: Effect; label: string }> = [
  { id: "shadow", label: "ظل" },
  { id: "outline", label: "حدود" },
  { id: "box", label: "خلفية" },
  { id: "none", label: "بلا تأثير" },
];

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  return text.split("\n").flatMap((paragraph) => {
    const lines: string[] = [];
    let line = "";
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(next).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    }
    return [...lines, line];
  });
}

function drawLayer(ctx: CanvasRenderingContext2D, layer: Layer, family: string): Box {
  const { width, height } = ctx.canvas;
  const size = (layer.size / 100) * Math.min(width, height);
  ctx.save();
  ctx.font = `${size}px "${family}", sans-serif`;
  ctx.direction = "rtl";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const lines = wrapLines(ctx, layer.text, width * 0.92);
  const lineHeight = size * 1.5;
  const boxWidth = Math.max(...lines.map((line) => ctx.measureText(line).width), size) + size * 0.6;
  const boxHeight = lineHeight * lines.length + size * 0.2;
  ctx.translate(layer.x * width, layer.y * height);
  ctx.rotate((layer.rotate * Math.PI) / 180);
  if (layer.effect === "box") {
    ctx.fillStyle = layer.effectColor;
    ctx.beginPath();
    ctx.rect(-boxWidth / 2, -boxHeight / 2, boxWidth, boxHeight);
    ctx.fill();
  }
  if (layer.effect === "shadow") {
    ctx.shadowColor = layer.effectColor;
    ctx.shadowBlur = size * 0.16;
    ctx.shadowOffsetY = size * 0.05;
  }
  lines.forEach((line, index) => {
    const y = (index - (lines.length - 1) / 2) * lineHeight;
    if (layer.effect === "outline") {
      ctx.strokeStyle = layer.effectColor;
      ctx.lineWidth = size * 0.12;
      ctx.lineJoin = "round";
      ctx.strokeText(line, 0, y);
    }
    ctx.fillStyle = layer.color;
    ctx.fillText(line, 0, y);
  });
  ctx.restore();
  return { id: layer.id, x: layer.x * width, y: layer.y * height, width: boxWidth, height: boxHeight, angle: (layer.rotate * Math.PI) / 180 };
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export default function PhotoText() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const boxes = useRef<Box[]>([]);
  const drag = useRef<{ id: number; dx: number; dy: number } | null>(null);
  const nextId = useRef(2);
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);
  const [photoError, setPhotoError] = useState(false);
  const [dropping, setDropping] = useState(false);
  const [layers, setLayers] = useState<Layer[]>([
    { id: 1, text: "اكتب هنا", fontId: "", size: 14, color: "#ffffff", effect: "shadow", effectColor: "#000000", rotate: 0, x: 0.5, y: 0.5 },
  ]);
  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState("");
  const [families, setFamilies] = useState<Record<string, string>>({});
  const [fontError, setFontError] = useState(false);

  const { data: allFonts = [], isLoading } = useQuery<Font[]>({ queryKey: ["/api/fonts"] });
  const fonts = useMemo(() => {
    const rank = (font: Font) => {
      const index = SUGGESTED.indexOf(font.slug ?? "");
      return index === -1 ? SUGGESTED.length : index;
    };
    return allFonts.filter((font) => !font.duplicateOf).sort((a, b) => rank(a) - rank(b));
  }, [allFonts]);
  const defaultFontId = fonts[0]?.id ?? "";
  const selected = layers.find((layer) => layer.id === selectedId) ?? layers[0];
  const selectedFont = fonts.find((font) => font.id === (selected?.fontId || defaultFontId));
  const query = search.trim().toLowerCase();
  const matches = fonts.filter((font) => !query || font.name.toLowerCase().includes(query) || font.nameArabic.includes(query)).slice(0, 200);
  // The chosen font stays in the list, or the menu would show an empty name.
  const visibleFonts = selectedFont && !matches.includes(selectedFont) ? [selectedFont, ...matches] : matches;

  const update = (patch: Partial<Layer>, id = selectedId) =>
    setLayers((current) => current.map((layer) => (layer.id === id ? { ...layer, ...patch } : layer)));

  const usedFonts = Array.from(new Set(layers.map((layer) => layer.fontId || defaultFontId))).filter(Boolean).join(",");
  useEffect(() => {
    let cancelled = false;
    setFontError(false);
    for (const id of usedFonts.split(",")) {
      const font = fonts.find((item) => item.id === id);
      if (!font) continue;
      loadFontFace(font)
        .then((family) => { if (!cancelled) setFamilies((current) => (current[id] ? current : { ...current, [id]: family })); })
        .catch(() => { if (!cancelled) setFontError(true); });
    }
    return () => { cancelled = true; };
  }, [usedFonts, fonts]);

  const draw = useCallback((showFrame: boolean) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const scale = photo ? Math.min(1, MAX_SIDE / Math.max(photo.naturalWidth, photo.naturalHeight)) : 1;
    const width = photo ? Math.round(photo.naturalWidth * scale) : 1080;
    const height = photo ? Math.round(photo.naturalHeight * scale) : 1080;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    if (photo) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(photo, 0, 0, width, height);
    } else {
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#7c2f22");
      gradient.addColorStop(1, "#1a1210");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    }
    boxes.current = layers
      .filter((layer) => layer.text.trim() && families[layer.fontId || defaultFontId])
      .map((layer) => drawLayer(ctx, layer, families[layer.fontId || defaultFontId]));
    const box = boxes.current.find((item) => item.id === selectedId);
    if (showFrame && box && layers.length > 1) {
      ctx.save();
      ctx.translate(box.x, box.y);
      ctx.rotate(box.angle);
      ctx.strokeStyle = "#e56851";
      ctx.lineWidth = Math.max(2, width / 400);
      ctx.setLineDash([width / 90, width / 130]);
      ctx.strokeRect(-box.width / 2, -box.height / 2, box.width, box.height);
      ctx.restore();
    }
  }, [photo, layers, families, defaultFontId, selectedId]);

  useEffect(() => { draw(true); }, [draw]);

  const openPhoto = (file?: File | null) => {
    if (!file) return;
    setPhotoError(false);
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => { setPhoto(image); URL.revokeObjectURL(url); };
    image.onerror = () => { setPhotoError(true); URL.revokeObjectURL(url); };
    image.src = url;
  };

  const canvasPoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return { x: ((clientX - rect.left) / rect.width) * canvas.width, y: ((clientY - rect.top) / rect.height) * canvas.height };
  };
  const hit = (point: { x: number; y: number }) => [...boxes.current].reverse().find((box) => {
    const dx = point.x - box.x;
    const dy = point.y - box.y;
    const along = dx * Math.cos(-box.angle) - dy * Math.sin(-box.angle);
    const across = dx * Math.sin(-box.angle) + dy * Math.cos(-box.angle);
    return Math.abs(along) <= box.width / 2 && Math.abs(across) <= box.height / 2;
  });

  // A finger on a text moves it; anywhere else on the photo it scrolls the page.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onTouch = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch && hit(canvasPoint(touch.clientX, touch.clientY))) event.preventDefault();
    };
    canvas.addEventListener("touchstart", onTouch, { passive: false });
    return () => canvas.removeEventListener("touchstart", onTouch);
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    const point = canvasPoint(event.clientX, event.clientY);
    const box = hit(point);
    if (!box) return;
    setSelectedId(box.id);
    drag.current = { id: box.id, dx: point.x - box.x, dy: point.y - box.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = event.currentTarget;
    const point = canvasPoint(event.clientX, event.clientY);
    if (!drag.current) {
      canvas.style.cursor = hit(point) ? "move" : "default";
      return;
    }
    update({ x: clamp((point.x - drag.current.dx) / canvas.width), y: clamp((point.y - drag.current.dy) / canvas.height) }, drag.current.id);
  };
  const endDrag = () => { drag.current = null; };
  const onKeyDown = (event: KeyboardEvent<HTMLCanvasElement>) => {
    const moves: Record<string, [number, number]> = { ArrowUp: [0, -0.01], ArrowDown: [0, 0.01], ArrowLeft: [-0.01, 0], ArrowRight: [0.01, 0] };
    const move = moves[event.key];
    if (!move || !selected) return;
    event.preventDefault();
    update({ x: clamp(selected.x + move[0]), y: clamp(selected.y + move[1]) }, selected.id);
  };

  const addLayer = () => {
    const id = nextId.current++;
    setLayers((current) => [...current, { ...selected, id, text: "نص جديد", y: clamp(selected.y > 0.7 ? 0.2 : selected.y + 0.2) }]);
    setSelectedId(id);
  };
  const removeLayer = () => {
    const rest = layers.filter((layer) => layer.id !== selected.id);
    setLayers(rest);
    setSelectedId(rest[0].id);
  };
  const download = () => {
    if (!canvasRef.current) return;
    draw(false);
    saveCanvas(canvasRef.current, photo ? "xfontat-photo.jpg" : "xfontat-photo.png", photo ? "image/jpeg" : "image/png");
    draw(true);
  };

  return (
    <ArabicToolPage page={photoTextPage}>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          <div
            className={`rounded-lg border bg-muted/40 p-2 ${dropping ? "border-primary" : ""}`}
            onDragOver={(event) => { event.preventDefault(); setDropping(true); }}
            onDragLeave={() => setDropping(false)}
            onDrop={(event) => { event.preventDefault(); setDropping(false); openPhoto(event.dataTransfer.files[0]); }}
          >
            <canvas
              ref={canvasRef}
              width={1080}
              height={1080}
              tabIndex={0}
              role="img"
              aria-label={`الصورة وعليها النص: ${layers.map((layer) => layer.text).join("، ")}. حرّك النص المحدد بالأسهم.`}
              className="mx-auto block h-auto max-h-[70vh] w-auto max-w-full rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onKeyDown={onKeyDown}
              data-testid="canvas-photo"
            />
          </div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" aria-label="اختيار صورة" onChange={(event) => { openPhoto(event.target.files?.[0]); event.target.value = ""; }} data-testid="input-photo" />
          <div className="mt-3 flex flex-wrap gap-2">
            <Button type="button" variant={photo ? "outline" : "default"} className="h-11 flex-1" onClick={() => fileRef.current?.click()} data-testid="button-photo">
              <ImagePlus className="me-2 h-4 w-4" aria-hidden="true" />
              {photo ? "تغيير الصورة" : "اختر صورة من جهازك"}
            </Button>
            <Button type="button" variant={photo ? "default" : "outline"} className="h-11 flex-1" onClick={download} disabled={!Object.keys(families).length} data-testid="button-photo-download">
              <Download className="me-2 h-4 w-4" aria-hidden="true" />
              تحميل الصورة
            </Button>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">اسحب النص على الصورة لتغيير مكانه. الصورة تبقى في جهازك ولا تُرفع إلى أي خادم.</p>
          {photoError && <p role="alert" className="mt-2 text-sm text-destructive">تعذّر فتح هذه الصورة. جرّب صورة JPG أو PNG.</p>}
        </div>

        <div className="space-y-5">
          <div>
            <div className="mb-2 flex flex-wrap gap-2" role="group" aria-label="النصوص">
              {layers.map((layer, index) => (
                <button
                  key={layer.id}
                  type="button"
                  aria-pressed={layer.id === selected.id}
                  onClick={() => setSelectedId(layer.id)}
                  className={`min-h-10 rounded-md border px-3 text-sm ${layer.id === selected.id ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted"}`}
                >
                  نص {index + 1}
                </button>
              ))}
              {layers.length < 6 && (
                <Button type="button" variant="outline" size="sm" className="min-h-10" onClick={addLayer} data-testid="button-add-text">
                  <Plus className="me-1 h-4 w-4" aria-hidden="true" />
                  إضافة نص
                </Button>
              )}
              {layers.length > 1 && (
                <Button type="button" variant="ghost" size="icon" className="h-10 w-10" onClick={removeLayer} aria-label="حذف النص المحدد">
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </Button>
              )}
            </div>
            <label htmlFor="photo-text" className="mb-2 block text-sm font-medium">النص</label>
            <Textarea id="photo-text" value={selected.text} onChange={(event) => update({ text: event.target.value }, selected.id)} rows={2} maxLength={200} dir="auto" className="text-lg" data-testid="input-photo-text" />
          </div>

          <div>
            <label htmlFor="photo-font-search" className="mb-2 block text-sm font-medium">الخط</label>
            <Input id="photo-font-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="ابحث باسم الخط" className="mb-2" />
            <Select value={selected.fontId || defaultFontId || undefined} onValueChange={(fontId) => update({ fontId }, selected.id)}>
              <SelectTrigger aria-label="الخط" data-testid="select-photo-font">
                <SelectValue placeholder={isLoading ? "جارٍ تحميل الخطوط..." : "اختر خطاً"} />
              </SelectTrigger>
              <SelectContent className="max-h-80">
                {visibleFonts.map((font) => <SelectItem key={font.id} value={font.id}>{font.nameArabic}</SelectItem>)}
              </SelectContent>
            </Select>
            {fontError && <p role="alert" className="mt-2 text-sm text-destructive">تعذّر تحميل ملف هذا الخط، اختر خطاً آخر.</p>}
            {selectedFont && (
              <p className="mt-2 text-sm text-muted-foreground">
                <Link href={`/font/${getCanonicalFontSlug(selectedFont)}`} className="text-primary underline underline-offset-4">صفحة الخط وترخيصه</Link>
              </p>
            )}
          </div>

          <div>
            <span id="photo-size" className="mb-2 block text-sm font-medium">الحجم</span>
            <Slider aria-labelledby="photo-size" value={[selected.size]} min={3} max={45} step={1} onValueChange={([size]) => update({ size }, selected.id)} />
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">لون النص</p>
            <div className="flex flex-wrap items-center gap-2">
              {SWATCHES.map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={`لون ${color}`}
                  aria-pressed={selected.color === color}
                  onClick={() => update({ color }, selected.id)}
                  className={`h-10 w-10 rounded-full border-2 ${selected.color === color ? "border-primary ring-2 ring-primary" : "border-border"}`}
                  style={{ backgroundColor: color }}
                />
              ))}
              <input type="color" aria-label="لون آخر" value={selected.color} onChange={(event) => update({ color: event.target.value }, selected.id)} className="h-10 w-12 cursor-pointer rounded border" />
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-medium">إبراز النص</p>
            <div className="flex flex-wrap items-center gap-2">
              {EFFECTS.map((effect) => (
                <button
                  key={effect.id}
                  type="button"
                  aria-pressed={selected.effect === effect.id}
                  onClick={() => update({ effect: effect.id }, selected.id)}
                  className={`min-h-10 rounded-md border px-3 text-sm ${selected.effect === effect.id ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted"}`}
                >
                  {effect.label}
                </button>
              ))}
              {selected.effect !== "none" && (
                <input type="color" aria-label="لون الظل أو الحدود أو الخلفية" value={selected.effectColor} onChange={(event) => update({ effectColor: event.target.value }, selected.id)} className="h-10 w-12 cursor-pointer rounded border" />
              )}
            </div>
          </div>

          <div>
            <span id="photo-rotate" className="mb-2 block text-sm font-medium">الميلان: {selected.rotate}°</span>
            <Slider aria-labelledby="photo-rotate" value={[selected.rotate]} min={-45} max={45} step={1} onValueChange={([rotate]) => update({ rotate }, selected.id)} />
          </div>
        </div>
      </div>

      <p className="mt-8 rounded-lg border bg-muted/40 p-5 leading-loose">
        تريد النص وحده بخلفية شفافة؟ استخدم{" "}
        <Link href={textToImagePage.path} className="text-primary underline underline-offset-4">أداة الكتابة بالخط العربي</Link>.
        {" "}وإذا احتجت عبارة جاهزة فاختر من{" "}
        <Link href="/captions" className="text-primary underline underline-offset-4">كابشن الصور</Link>.
      </p>
    </ArabicToolPage>
  );
}
