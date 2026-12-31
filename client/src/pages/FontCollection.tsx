import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Header } from "@/components/Header";
import { FontGrid, FontGridSkeleton } from "@/components/FontGrid";
import { FontListItem } from "@/components/FontListItem";
import { Pagination } from "@/components/Pagination";
import { CollectionGuide } from "@/components/CollectionGuide";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";
import { localizedCollections } from "@/lib/localizedPagesContent";
import { Breadcrumb } from "@/components/Breadcrumb";
import { createBreadcrumbSchema, SITE_ORIGIN } from "@/lib/schemas";
import { getCollectionBySlug, collections, collectionFonts } from "@/lib/collectionsData";
import { getCanonicalFontSlug } from "@/lib/slugify";
import { groupFontsByFamily } from "@/lib/fontFamily";
import { useFavorites } from "@/hooks/use-favorites";
import type { Font } from "@shared/schema";

const FONTS_PER_PAGE = 15;

export default function FontCollection() {
  const [match, params] = useRoute("/collection/:slug");
  const slug = params?.slug;

  const [searchQuery, setSearchQuery] = useState("");
  const [fontSize, setFontSize] = useState(48);
  const [favorites, setFavorites] = useFavorites();
  const [currentPage, setCurrentPage] = useState(1);

  const collection = slug ? getCollectionBySlug(slug) : undefined;
  const defaultPreview = collection?.previewText ?? "بسم الله الرحمن الرحيم";
  const [previewText, setPreviewText] = useState(defaultPreview);

  const categoriesParam = collection?.categories.map(c => encodeURIComponent(c)).join(',') ?? '';

  const { data: allCategoryFonts = [], isLoading } = useQuery<Font[]>({
    queryKey: [`/api/fonts?categories=${categoriesParam}`],
    enabled: !!categoriesParam,
  });

  const filteredFonts = (collection ? collectionFonts(collection, allCategoryFonts) : allCategoryFonts)
    .filter(font => {
      if (!searchQuery) return true;
      return (
        font.nameArabic.includes(searchQuery) ||
        font.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });

  // One card per family, as on the home and category pages.
  const families = groupFontsByFamily(filteredFonts);
  const totalPages = Math.ceil(families.length / FONTS_PER_PAGE);
  const startIndex = (currentPage - 1) * FONTS_PER_PAGE;
  const currentFamilies = families.slice(startIndex, startIndex + FONTS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, slug]);

  useEffect(() => {
    setPreviewText(defaultPreview);
  }, [defaultPreview]);

  const handleToggleFavorite = (fontId: string) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(fontId)) next.delete(fontId); else next.add(fontId);
      return next;
    });
  };

  if (!collection) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">المجموعة غير موجودة</h1>
        <Link href="/" data-testid="link-home-404"><span className="hover:underline">العودة للرئيسية</span></Link>
      </div>
    );
  }

  const breadcrumbItems = [
    { label: "الرئيسية", href: "/" },
    { label: collection.titleArabic, href: `/collection/${slug}` }
  ];

  // The eight that follow this one, so every collection is linked from others.
  const position = collections.indexOf(collection);
  const otherCollections = [...collections.slice(position + 1), ...collections.slice(0, position)].slice(0, 8);

  // Matches the server-rendered description in server/seoHtml.ts.
  const seoDescription = collection.description;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      createBreadcrumbSchema([
        { name: "الرئيسية", url: `${SITE_ORIGIN}/` },
        { name: collection.titleArabic, url: `${SITE_ORIGIN}/collection/${slug}` }
      ]),
      {
        "@type": "CollectionPage",
        "name": collection.title,
        "description": seoDescription,
        "url": `${SITE_ORIGIN}/collection/${slug}`,
        "inLanguage": "ar",
        "numberOfItems": filteredFonts.length,
        "keywords": collection.keywords.join(", ")
      },
      {
        "@type": "ItemList",
        "name": `خطوط ${collection.titleArabic}`,
        "numberOfItems": filteredFonts.length,
        "itemListElement": filteredFonts.map((font, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "item": {
            "@type": "CreativeWork",
            "name": font.nameArabic,
            "url": `${SITE_ORIGIN}/font/${getCanonicalFontSlug(font)}`
          }
        }))
      },
      {
        "@type": "FAQPage",
        "mainEntity": collection.faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      },
      ...(collection.guide ? [{
        "@type": "HowTo",
        "name": collection.guide.heading,
        "step": collection.guide.steps.map((text, index) => ({ "@type": "HowToStep", "position": index + 1, "text": text })),
      }] : []),
    ]
  };
  const hasTranslation = Boolean(localizedCollections.en[collection.slug] || localizedCollections.fr[collection.slug]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead
        title={`${collection.title} | xfontat`}
        description={seoDescription}
        path={`/collection/${slug}`}
        schema={schema}
        localized={hasTranslation}
      />

      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        previewText={previewText}
        onPreviewTextChange={setPreviewText}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
      />

      <Breadcrumb items={breadcrumbItems} />

      <div className="container mx-auto px-3 md:px-4 pt-6 pb-2">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">{collection.titleArabic}</h1>
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
          {collection.longDescription}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {collection.useCases.map(uc => (
            <span key={uc} className="px-3 py-1 bg-muted text-sm rounded-md">{uc}</span>
          ))}
        </div>
        {collection.callout && (
          <div className="mb-4 rounded-lg border border-primary/40 bg-primary/5 p-4">
            <p className="text-sm leading-relaxed mb-3">{collection.callout.text}</p>
            <Link href={collection.callout.href} className="inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
              {collection.callout.label}
            </Link>
          </div>
        )}
        {collection.guide && <CollectionGuide guide={collection.guide} />}
      </div>

      <main className="flex-1 container mx-auto px-3 md:px-4 py-4 md:py-6">
        {isLoading ? (
          <FontGridSkeleton />
        ) : filteredFonts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground">لم يتم العثور على خطوط</p>
          </div>
        ) : (
          <>
            <div className="mb-3 md:mb-4 pb-3 border-b">
              <p className="text-xs md:text-sm text-muted-foreground">
                عرض {startIndex + 1} - {Math.min(startIndex + FONTS_PER_PAGE, families.length)} من {families.length} عائلة خطوط ({filteredFonts.length} ملف)
              </p>
            </div>
            <FontGrid>
              {currentFamilies.map(({ primary: font, variants }) => (
                <FontListItem
                  key={font.id}
                  {...font}
                  variantCount={variants.length}
                  previewText={previewText}
                  fontSize={fontSize}
                  isFavorite={favorites.has(font.id)}
                  onToggleFavorite={() => handleToggleFavorite(font.id)}
                />
              ))}
            </FontGrid>
            {totalPages > 1 && (
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
            )}
          </>
        )}

        <div className="mt-12 border rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">أسئلة شائعة عن {collection.titleArabic}</h2>
          <div className="space-y-4">
            {collection.faqs.map((faq, i) => (
              <div key={i} className="border-b last:border-0 pb-4 last:pb-0">
                <h3 className="font-semibold mb-2">{faq.question}</h3>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4">تصفح مجموعات أخرى</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {otherCollections.map(c => (
              <Link
                key={c.slug}
                href={`/collection/${c.slug}`}
                className="border rounded-lg p-3 hover-elevate text-center"
                data-testid={`link-other-collection-${c.slug}`}
              >
                <p className="text-sm font-medium">{c.titleArabic}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
