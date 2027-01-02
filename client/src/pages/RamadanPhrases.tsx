import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Download } from "lucide-react";
import type { Font } from "@shared/schema";
import { ArabicToolPage } from "@/components/ArabicToolPage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loadFontFace, saveCanvas } from "@/lib/toolFonts";
import { RAMADAN_PHRASES, ramadanPhrasesPage } from "@/lib/toolPages";
import { getCanonicalFontSlug } from "@/lib/slugify";

const FONT_SLUGS = ["a-moshref-thulth", "aref-ruqaa", "rakkas", "gulzar", "katibeh", "lalezar-regular", "reem-kufi", "amiri-bold", "jomhuria", "vibes", "elmessiri-bold", "badeendisplay-regular"];
const COLORS = [
  { value: "#111111", label: "أسود" },
  { value: "#ffffff", label: "أبيض" },
  { value: "#c8963e", label: "ذهبي" },
  { value: "#1f7a5c", label: "أخضر" },
  { value: "#1d3366", label: "كحلي" },
];

// The phrase cropped to its ink, so it drops into a design without spare space.
function drawPhrase(canvas: HTMLCanvasElement, text: string, family: string, color: string, width: number) {
  const ctx = canvas.getContext("2d")!;
  const measure = (size: number) => {
    ctx.font = `${size}px "${family}"`;
    ctx.direction = "rtl";
    ctx.textAlign = "center";
    const box = ctx.measureText(text);
    return { left: box.actualBoundingBoxLeft, right: box.actualBoundingBoxRight, up: box.actualBoundingBoxAscent, down: box.actualBoundingBoxDescent };
  };
  const trial = measure(200);
  const size = (200 * width * 0.92) / (trial.left + trial.right);
  const box = measure(size);
  const pad = width * 0.04;
  canvas.width = width;
  canvas.height = Math.ceil(box.up + box.down + pad * 2);
  // Resizing the canvas resets its state.
  measure(size);
  ctx.fillStyle = color;
  ctx.fillText(text, pad + box.left, pad + box.up);
}

function PhraseCard({ font, text, color }: { font: Font; text: string; color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [family, setFamily] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadFontFace(font).then((loaded) => { if (!cancelled) setFamily(loaded); }).catch(() => {});
    return () => { cancelled = true; };
  }, [font]);
  useEffect(() => {
    if (family && canvasRef.current) drawPhrase(canvasRef.current, text, family, color, 900);
  }, [family, text, color]);

  const download = () => {
    if (!family) return;
    const canvas = document.createElement("canvas");
    drawPhrase(canvas, text, family, color, 2400);
    saveCanvas(canvas, `ramadan-${getCanonicalFontSlug(font)}.png`);
  };

  return (
    <li className="flex flex-col rounded-lg border bg-card p-3">
      <div className={`grid h-48 place-items-center overflow-hidden rounded-md p-4 ${color === "#ffffff" ? "bg-neutral-800" : "bg-neutral-100"}`}>
        <canvas ref={canvasRef} role="img" aria-label={`${text} بخط ${font.nameArabic}`} className={`max-h-full max-w-full ${family ? "" : "invisible"}`} />
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <Link href={`/font/${getCanonicalFontSlug(font)}`} className="truncate text-sm text-muted-foreground hover:text-primary">{font.nameArabic}</Link>
        <Button type="button" className="h-11 shrink-0" onClick={download} disabled={!family} aria-label={`تحميل ${text} بخط ${font.nameArabic} PNG`} data-testid={`button-phrase-${font.slug}`}>
          <Download className="me-2 h-4 w-4" aria-hidden="true" />
          PNG
        </Button>
      </div>
    </li>
  );
}

export default function RamadanPhrases() {
  const [phrase, setPhrase] = useState(RAMADAN_PHRASES[0]);
  const [color, setColor] = useState(COLORS[0].value);
  const { data: allFonts = [] } = useQuery<Font[]>({ queryKey: ["/api/fonts"] });
  const fonts = FONT_SLUGS.map((slug) => allFonts.find((font) => font.slug === slug)).filter((font): font is Font => Boolean(font));
  const text = phrase.trim() || RAMADAN_PHRASES[0];

  return (
    <ArabicToolPage page={ramadanPhrasesPage}>
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="اختر العبارة">
          {RAMADAN_PHRASES.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={text === item}
              onClick={() => setPhrase(item)}
              className={`min-h-10 rounded-full border px-4 text-sm transition-colors ${text === item ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted"}`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <label htmlFor="ramadan-phrase" className="mb-2 block text-sm font-medium">أو اكتب عبارتك</label>
            <Input id="ramadan-phrase" value={phrase} onChange={(event) => setPhrase(event.target.value)} maxLength={50} dir="auto" className="h-11 text-lg" data-testid="input-ramadan-phrase" />
          </div>
          <div className="flex items-center gap-2" role="group" aria-label="لون العبارة">
            {COLORS.map((item) => (
              <button
                key={item.value}
                type="button"
                aria-label={item.label}
                aria-pressed={color === item.value}
                onClick={() => setColor(item.value)}
                className={`h-11 w-11 rounded-full border-2 ${color === item.value ? "border-primary ring-2 ring-primary" : "border-border"}`}
                style={{ backgroundColor: item.value }}
              />
            ))}
          </div>
        </div>
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fonts.map((font) => <PhraseCard key={font.id} font={font} text={text} color={color} />)}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild variant="outline" className="h-11"><Link href="/collection/khotot-ramadan">خطوط رمضان للتحميل</Link></Button>
        <Button asChild variant="outline" className="h-11"><Link href="/tahnia/ramadan">بطاقة رمضان باسمك</Link></Button>
        <Button asChild variant="outline" className="h-11"><Link href="/kitaba-ala-alsowar">اكتب العبارة على صورتك</Link></Button>
      </div>
    </ArabicToolPage>
  );
}
