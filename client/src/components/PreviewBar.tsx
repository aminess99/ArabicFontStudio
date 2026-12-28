import { useEffect, useRef, useState } from "react";
import { Type } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

const TEXT = {
  ar: { label: "نص معاينة الخطوط", placeholder: "اكتب نصاً لمعاينته بكل الخطوط...", size: (value: number) => `حجم خط المعاينة: ${value} بكسل` },
  en: { label: "Font preview text", placeholder: "Type text to preview in every font...", size: (value: number) => `Preview size: ${value} pixels` },
  fr: { label: "Texte d’aperçu", placeholder: "Saisissez un texte à voir dans chaque police...", size: (value: number) => `Taille de l’aperçu : ${value} pixels` },
};

// Second header row on pages that list fonts. On phones it folds away while
// scrolling down and comes back on the way up.
export function PreviewBar({ previewText, onPreviewTextChange, fontSize = 48, onFontSizeChange, locale = "ar" }: {
  previewText: string;
  onPreviewTextChange: (value: string) => void;
  fontSize?: number;
  onFontSizeChange?: (value: number) => void;
  locale?: "ar" | "en" | "fr";
}) {
  const [collapsed, setCollapsed] = useState(false);
  const focusedRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const text = TEXT[locale];

  useEffect(() => {
    const handleScroll = () => {
      if (focusedRef.current) return;
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;
      if (currentY < 72) setCollapsed(false);
      else if (delta > 12) setCollapsed(true);
      else if (delta < -12) setCollapsed(false);
      lastScrollYRef.current = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`bg-muted/30 overflow-hidden transition-all duration-200 md:max-h-40 md:opacity-100 ${
        collapsed ? "max-h-0 opacity-0 pointer-events-none md:pointer-events-auto" : "max-h-40 opacity-100"
      }`}
    >
      <div className="container mx-auto px-3 md:px-4 py-2 md:py-3">
        <div className="space-y-3 md:space-y-0 md:flex md:items-center md:gap-3">
          <div className="flex-1 min-w-0 md:min-w-[200px]">
            <label htmlFor="header-preview-text" className="sr-only">{text.label}</label>
            <Input
              id="header-preview-text"
              type="text"
              dir={locale === "ar" ? undefined : "auto"}
              placeholder={text.placeholder}
              value={previewText}
              onChange={(e) => onPreviewTextChange(e.target.value)}
              onFocus={() => {
                focusedRef.current = true;
                setCollapsed(false);
              }}
              onBlur={() => {
                focusedRef.current = false;
              }}
              data-testid="input-preview-text"
              className="h-10 bg-background text-sm md:text-base"
            />
          </div>

          {onFontSizeChange && (
            <div className="flex items-center gap-2 md:gap-3 w-full md:w-auto">
              <Type className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />
              <div className="flex-1 md:w-32">
                <Slider
                  value={[fontSize]}
                  onValueChange={(value) => onFontSizeChange(value[0])}
                  min={16}
                  max={72}
                  step={2}
                  aria-label={text.size(fontSize)}
                  data-testid="slider-font-size-header"
                />
              </div>
              <span className="text-xs md:text-sm text-muted-foreground shrink-0 min-w-[2.5rem]">{fontSize}px</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
