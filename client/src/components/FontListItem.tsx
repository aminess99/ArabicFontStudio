import { ArrowLeft, ChevronLeft, Heart, Layers } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLazyFont } from "@/hooks/use-lazy-font";
import { getCanonicalFontSlug } from "@/lib/slugify";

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
}: FontListItemProps) {
  const { ref, fontFamily } = useLazyFont<HTMLDivElement>(name, fileUrl);
  const fontPath = `/font/${getCanonicalFontSlug({ slug, name, fileName, category })}`;

  return (
    <div ref={ref} className="flex min-w-0 flex-col rounded-lg border bg-card px-4 py-2 transition-colors hover:border-primary/60 md:p-5" data-testid={`font-item-${name}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-h-11 min-w-0 flex-wrap items-center gap-2">
          <h3 className="min-w-0 truncate text-sm font-semibold md:text-base">
            <Link href={fontPath} className="hover:text-primary transition-colors">{nameArabic}</Link>
          </h3>
          {/* Several fonts can share an Arabic name, such as "ثلث". */}
          {nameArabic !== name && <span dir="ltr" className="min-w-0 truncate text-xs text-muted-foreground">{name}</span>}
          <Badge variant="outline" className="shrink-0 text-xs font-normal text-muted-foreground">{category}</Badge>
          {variantCount > 1 && (
            <Badge variant="secondary" className="shrink-0 gap-1 text-xs">
              <Layers className="h-3 w-3" aria-hidden="true" />
              {variantCount} أوزان
            </Badge>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className={`h-11 w-11 shrink-0 ${isFavorite ? "text-red-500" : ""}`}
          onClick={onToggleFavorite}
          aria-label={isFavorite ? `إزالة خط ${nameArabic} من المفضلة` : `إضافة خط ${nameArabic} إلى المفضلة`}
          aria-pressed={isFavorite}
          data-testid={`button-favorite-${name}`}
        >
          <Heart className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} aria-hidden="true" />
        </Button>
      </div>

      <Link
        href={fontPath}
        aria-label={`معاينة خط ${nameArabic}`}
        className="flex min-h-16 flex-1 items-center justify-between gap-2 break-words pb-2 md:min-h-24 md:py-2 transition-opacity hover:opacity-80"
        style={{
          fontFamily,
          fontSize: window.innerWidth < 768 ? `${Math.min(fontSize, 36)}px` : `${fontSize}px`,
          lineHeight: 1.6,
        }}
        data-testid={`text-preview-${name}`}
      >
        <span className="min-w-0">{previewText}</span>
        <ChevronLeft className="h-5 w-5 shrink-0 text-muted-foreground md:hidden" aria-hidden="true" />
      </Link>

      {/* On phones the whole preview is the link, which keeps the list short. */}
      <div className="mt-2 hidden items-center justify-between gap-3 md:flex">
        <p className="min-w-0 truncate text-xs text-muted-foreground">{designer ? `تصميم: ${designer}` : ""}</p>
        <Button asChild variant="outline" className="h-11 shrink-0 hover:bg-primary hover:text-primary-foreground hover:border-primary">
          <Link href={fontPath} data-testid={`button-view-${name}`}>
            عرض الخط
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
