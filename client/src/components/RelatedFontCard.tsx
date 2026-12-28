import { Link } from "wouter";
import type { Font } from "@shared/schema";
import { useLazyFont } from "@/hooks/use-lazy-font";
import { getCanonicalFontSlug } from "@/lib/slugify";

export function RelatedFontCard({ font, previewText }: { font: Font; previewText: string }) {
  const { ref, fontFamily } = useLazyFont<HTMLAnchorElement>(font.name, font.fileUrl);
  return (
    <Link
      ref={ref}
      href={`/font/${getCanonicalFontSlug(font)}`}
      className="flex flex-col rounded-lg border p-4 transition-colors hover:border-primary"
      data-testid={`link-related-font-${font.id}`}
    >
      <span className="flex items-center justify-between gap-2">
        <h3 className="truncate text-sm font-medium">
          {font.nameArabic}
          {font.nameArabic !== font.name && <span dir="ltr" className="ms-2 text-xs font-normal text-muted-foreground">{font.name}</span>}
        </h3>
        <span className="shrink-0 text-xs text-muted-foreground">{font.fileFormat}</span>
      </span>
      <span className="mt-2 block h-16 overflow-hidden whitespace-nowrap text-2xl leading-[4rem]" style={{ fontFamily }} aria-hidden="true">
        {previewText}
      </span>
    </Link>
  );
}
