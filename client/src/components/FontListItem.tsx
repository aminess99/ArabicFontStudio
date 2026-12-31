import { ChevronLeft, ChevronRight, Download, Heart, Layers } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLazyFont } from "@/hooks/use-lazy-font";
import { getCanonicalFontSlug } from "@/lib/slugify";

type CardLocale = "ar" | "en" | "fr";

const CARD_TEXT: Record<CardLocale, {
  weights: (count: number) => string;
  add: (name: string) => string;
  remove: (name: string) => string;
  preview: (name: string) => string;
  designer: (name: string) => string;
  download: string;
  downloadLabel: (name: string) => string;
}> = {
  ar: {
    weights: (count) => `${count} أوزان`,
    add: (name) => `إضافة خط ${name} إلى المفضلة`,
    remove: (name) => `إزالة خط ${name} من المفضلة`,
    preview: (name) => `معاينة خط ${name}`,
    designer: (name) => `تصميم: ${name}`,
    download: "تحميل الخط",
    downloadLabel: (name) => `تحميل خط ${name}`,
  },
  en: {
    weights: (count) => `${count} styles`,
    add: (name) => `Add ${name} to favorites`,
    remove: (name) => `Remove ${name} from favorites`,
    preview: (name) => `Preview ${name}`,
    designer: (name) => `By ${name}`,
    download: "Download",
    downloadLabel: (name) => `Download ${name}`,
  },
  fr: {
    weights: (count) => `${count} styles`,
    add: (name) => `Ajouter ${name} aux favoris`,
    remove: (name) => `Retirer ${name} des favoris`,
    preview: (name) => `Aperçu de ${name}`,
    designer: (name) => `Par ${name}`,
    download: "Télécharger",
    downloadLabel: (name) => `Télécharger ${name}`,
  },
};

interface FontListItemProps {
  name: string;
  nameArabic: string;
  designer?: string | null;
  category: string;
  fileUrl: string;
  fileName: string;
  slug?: string | null;
  previewText: string;
  fontSize: number;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  variantCount?: number;
  locale?: CardLocale;
  // Category name in the page language; defaults to the Arabic one.
  categoryLabel?: string;
}

export function FontListItem({
  name,
  nameArabic,
  designer,
  category,
  fileUrl,
  fileName,
  slug,
  previewText,
  fontSize,
  isFavorite = false,
  onToggleFavorite,
  variantCount = 1,
  locale = "ar",
  categoryLabel = category,
}: FontListItemProps) {
  const { ref, fontFamily } = useLazyFont<HTMLDivElement>(name, fileUrl);
  const text = CARD_TEXT[locale];
  const isArabic = locale === "ar";
  // Arabic pages lead with the Arabic name, the others with the Latin one.
  const title = isArabic ? nameArabic : name;
  const otherName = isArabic ? name : nameArabic;
  const Chevron = isArabic ? ChevronLeft : ChevronRight;
  const fontPath = `${isArabic ? "" : `/${locale}`}/font/${getCanonicalFontSlug({ slug, name, fileName, category })}`;

  return (
    <div ref={ref} className="flex min-w-0 flex-col rounded-lg border bg-card px-4 py-2 transition-colors hover:border-primary/60 md:p-5" data-testid={`font-item-${name}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-h-11 min-w-0 flex-wrap items-center gap-2">
          <h3 className="min-w-0 truncate text-sm font-semibold md:text-base">
            <Link href={fontPath} className="hover:text-primary transition-colors">{title}</Link>
          </h3>
          {/* Several fonts can share an Arabic name, such as "ثلث". */}
          {otherName !== title && <span dir={isArabic ? "ltr" : "rtl"} lang={isArabic ? "en" : "ar"} className="min-w-0 truncate text-xs text-muted-foreground">{otherName}</span>}
          <Badge variant="outline" className="shrink-0 text-xs font-normal text-muted-foreground">{categoryLabel}</Badge>
          {variantCount > 1 && (
            <Badge variant="secondary" className="shrink-0 gap-1 text-xs">
              <Layers className="h-3 w-3" aria-hidden="true" />
              {text.weights(variantCount)}
            </Badge>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className={`h-11 w-11 shrink-0 ${isFavorite ? "text-red-500" : ""}`}
          onClick={onToggleFavorite}
          aria-label={isFavorite ? text.remove(title) : text.add(title)}
          aria-pressed={isFavorite}
          data-testid={`button-favorite-${name}`}
        >
          <Heart className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} aria-hidden="true" />
        </Button>
      </div>

      <Link
        href={fontPath}
        aria-label={text.preview(title)}
        className="flex min-h-16 flex-1 items-center justify-between gap-2 break-words pb-2 md:min-h-24 md:py-2 transition-opacity hover:opacity-80"
        style={{
          fontFamily,
          fontSize: window.innerWidth < 768 ? `${Math.min(fontSize, 36)}px` : `${fontSize}px`,
          lineHeight: 1.6,
        }}
        data-testid={`text-preview-${name}`}
      >
        <span className="min-w-0" dir="auto">{previewText}</span>
        <Chevron className="h-5 w-5 shrink-0 text-muted-foreground md:hidden" aria-hidden="true" />
      </Link>

      {/* Leads to the font page, where the file, its details and its license are. */}
      <div className="mb-2 flex items-center justify-between gap-3 md:mb-0 md:mt-2">
        <p className="min-w-0 truncate text-xs text-muted-foreground">{designer ? text.designer(designer) : ""}</p>
        <Button asChild className="h-11 shrink-0">
          <Link href={fontPath} aria-label={text.downloadLabel(title)} data-testid={`button-view-${name}`}>
            <Download className="me-2 h-4 w-4" aria-hidden="true" />
            {text.download}
          </Link>
        </Button>
      </div>
    </div>
  );
}
