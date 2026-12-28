import { useEffect, useState } from "react";
import { Link } from "wouter";
import { generateFontFamily, loadFont } from "@/lib/fontLoader";

// Openly licensed fonts only: this is the first thing a visitor sees.
const SHOWCASE = [
  { name: "Rakkas", slug: "rakkas", fileUrl: "/fonts/تصميم/Rakkas.ttf", scale: 1.2, shift: 0.08 },
  { name: "Reem Kufi", slug: "reem-kufi", fileUrl: "/fonts/كوفي/Reem-Kufi.ttf", scale: 1, shift: 0 },
  { name: "Katibeh", slug: "katibeh", fileUrl: "/fonts/تصميم/Katibeh.ttf", scale: 1.25, shift: 0.18 },
  { name: "Blaka", slug: "blaka", fileUrl: "/fonts/خطوط الحرة/Blaka.ttf", scale: 1.1, shift: 0 },
];
const INTERVAL_MS = 3200;

const LINK_TEXT = { ar: "شاهد هذا الخط", en: "See this font", fr: "Voir cette police" };

export function HomeHero({ locale = "ar" }: { locale?: "ar" | "en" | "fr" }) {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const font = SHOWCASE[index];

  useEffect(() => {
    let active = true;
    loadFont(generateFontFamily(font.name), font.fileUrl).finally(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
    };
  }, [font]);

  useEffect(() => {
    if (!ready || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active = true;
    const next = (index + 1) % SHOWCASE.length;
    const timer = window.setTimeout(() => {
      // Swap only once the next font has arrived, so the word never flashes in a fallback.
      loadFont(generateFontFamily(SHOWCASE[next].name), SHOWCASE[next].fileUrl).finally(() => {
        if (active) setIndex(next);
      });
    }, INTERVAL_MS);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [index, ready, paused]);

  return (
    <div
      className="relative flex h-36 flex-col overflow-hidden rounded-lg bg-primary text-primary-foreground md:h-full md:min-h-60"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      data-testid="home-hero"
    >
      <p
        key={font.slug}
        className={`flex flex-1 items-center justify-center whitespace-nowrap px-4 leading-none transition-opacity duration-300 ${ready ? "opacity-100 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500" : "opacity-0"}`}
        style={{ fontFamily: `"${generateFontFamily(font.name)}", sans-serif`, fontSize: `calc(clamp(3.25rem, 8vw, 6.5rem) * ${font.scale})`, paddingTop: `${font.shift * 2}em` }}
        aria-hidden="true"
      >
        جمال الحرف
      </p>
      <Link
        href={`${locale === "ar" ? "" : `/${locale}`}/font/${font.slug}`}
        className="flex min-h-11 items-center justify-between border-t border-primary-foreground/20 px-4 text-sm font-medium hover:underline underline-offset-4"
      >
        <span dir="ltr">{font.name}</span>
        <span>{LINK_TEXT[locale]}</span>
      </Link>
    </div>
  );
}
