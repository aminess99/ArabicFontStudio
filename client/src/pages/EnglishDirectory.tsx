import { useEffect, useMemo, useState } from "react";
import { Link, useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { SEOHead } from "@/components/SEOHead";
import { Breadcrumb } from "@/components/Breadcrumb";
import { CategoryFilter } from "@/components/CategoryFilter";
import { FontGrid, FontGridSkeleton } from "@/components/FontGrid";
import { FontListItem } from "@/components/FontListItem";
import { HomeHero } from "@/components/HomeHero";
import { Pagination } from "@/components/Pagination";
import { IntlFooter, IntlHeader } from "@/components/IntlShell";
import { ToolTiles } from "@/components/ToolTiles";
import { getCanonicalFontSlug } from "@/lib/slugify";
import { localizedCollections } from "@/lib/localizedPagesContent";
import { groupFontsByFamily } from "@/lib/fontFamily";
import {
  categoryLabelFor,
  englishCategories,
  englishHome,
  frenchCategories,
  frenchHome,
} from "@/lib/internationalContent";
import { useFavorites } from "@/hooks/use-favorites";
import { missesAllah } from "@/lib/fontNotes";
import type { Font } from "@shared/schema";

const PAGE_SIZE = 15;

export default function EnglishDirectory() {
  const pathname = typeof window === "undefined" ? "/en" : window.location.pathname;
  const locale = pathname === "/fr" || pathname.startsWith("/fr/") ? "fr" : "en";
  const isFrench = locale === "fr";
  const homeCopy = isFrench ? frenchHome : englishHome;
  const categories = isFrench ? frenchCategories : englishCategories;
  const [, englishCategoryParams] = useRoute("/en/fonts/:category");
  const [, frenchCategoryParams] = useRoute("/fr/fonts/:category");
  const categorySlug = englishCategoryParams?.category || frenchCategoryParams?.category;
  const category = categories.find((item) => item.slug === categorySlug);
  const invalidCategory = Boolean(categorySlug && !category);
  const [search, setSearch] = useState(() => (
    typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get("q") || ""
  ));
  const [previewText, setPreviewText] = useState("بسم الله الرحمن الرحيم");
  const [previewSize, setPreviewSize] = useState(48);
  const [favorites, setFavorites] = useFavorites();
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [search, categorySlug]);

  const fontQueryPath = category
    ? `/api/fonts?category=${encodeURIComponent(category.arabicCategory)}`
    : "/api/fonts";
  const { data: allFonts = [], isLoading, isError, refetch } = useQuery<Font[]>({
    queryKey: [fontQueryPath],
    enabled: !invalidCategory,
  });

  const fonts = useMemo(
    () => allFonts
      .filter((font) => {
        // A duplicate copy lives in another category; list the primary only.
        if (font.duplicateOf && !category) return false;
        if (!search.trim()) return true;
        const needle = search.trim().toLowerCase();
        return font.name.toLowerCase().includes(needle)
          || font.nameArabic.includes(search.trim())
          || Boolean(font.designer?.toLowerCase().includes(needle));
      })
      .sort((a, b) => Number(missesAllah(a)) - Number(missesAllah(b)) || new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime()),
    [allFonts, search, category],
  );
  const groupedFonts = useMemo(() => groupFontsByFamily(fonts), [fonts]);
  const total = groupedFonts.length;
  const totalPages = Math.ceil(total / PAGE_SIZE);
  const currentGroups = groupedFonts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const title = category?.title ?? homeCopy.title;
  const description = category?.description ?? homeCopy.description;
  const path = category ? `/${locale}/fonts/${category.slug}` : `/${locale}`;
  const arabicPath = category ? `/fonts/${category.slug}` : "/";
  const heading = category ? category.heading ?? category.name : homeCopy.heading;
  const intro = category?.intro ?? homeCopy.intro;
  const faqs = category?.faqs ?? homeCopy.faqs;
  const homeCollectionEntries = Object.entries(localizedCollections[locale]);
  const alternates = [
    { lang: "en", href: `https://xfontat.com/${category ? `en/fonts/${category.slug}` : "en"}` },
    { lang: "fr", href: `https://xfontat.com/${category ? `fr/fonts/${category.slug}` : "fr"}` },
    { lang: "ar", href: `https://xfontat.com${arabicPath}` },
    { lang: "x-default", href: `https://xfontat.com${arabicPath}` },
  ];

  const schema = invalidCategory
    ? undefined
    : category
      ? {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: heading,
          description,
          url: `https://xfontat.com${path}`,
          inLanguage: locale,
          numberOfItems: total,
        }
      : {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              name: "xfontat",
              url: `https://xfontat.com/${locale}`,
              description: homeCopy.description,
              inLanguage: locale,
            },
            {
              "@type": "CollectionPage",
              name: homeCopy.title,
              description: homeCopy.description,
              url: `https://xfontat.com/${locale}`,
              inLanguage: locale,
              numberOfItems: total,
            },
            {
              "@type": "ItemList",
              itemListElement: currentGroups.map((group, index) => ({
                "@type": "ListItem",
                position: index + 1 + (page - 1) * PAGE_SIZE,
                url: `https://xfontat.com/${locale}/font/${getCanonicalFontSlug(group.primary)}`,
                name: group.family,
              })),
            },
            {
              "@type": "FAQPage",
              mainEntity: homeCopy.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ],
        };

  const toggleFavorite = (fontId: string) => {
    setFavorites((current) => {
      const next = new Set(current);
      if (next.has(fontId)) next.delete(fontId);
      else next.add(fontId);
      return next;
    });
  };

  if (invalidCategory) {
    return (
      <main className="min-h-screen bg-background px-4 py-20 text-center" dir="ltr">
        <SEOHead
          title={isFrench ? "Catégorie introuvable | xfontat" : "Category not found | xfontat"}
          description={isFrench ? "La catégorie demandée est introuvable." : "The requested Arabic font category was not found."}
          path={`/${locale}/fonts/${categorySlug}`}
          lang={locale}
          direction="ltr"
        />
        <h1 className="text-3xl font-bold">{isFrench ? "Catégorie introuvable" : "Category not found"}</h1>
        <Link href={`/${locale}`} className="mt-5 inline-block underline underline-offset-4">
          {isFrench ? "Retour à la bibliothèque" : "Return to the font directory"}
        </Link>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground" dir="ltr">
      <SEOHead
        title={title}
        description={description}
        path={path}
        schema={schema}
        lang={locale}
        direction="ltr"
        alternates={alternates}
      />

      <IntlHeader
        locale={locale}
        languages={{
          ar: arabicPath,
          en: category ? `/en/fonts/${category.slug}` : "/en",
          fr: category ? `/fr/fonts/${category.slug}` : "/fr",
        }}
        searchQuery={search}
        onSearchChange={setSearch}
        previewText={previewText}
        onPreviewTextChange={setPreviewText}
        fontSize={previewSize}
        onFontSizeChange={setPreviewSize}
      />

      {category && (
        <Breadcrumb dir="ltr" items={[{ label: isFrench ? "Accueil" : "Home", href: `/${locale}` }, { label: category.name, href: path }]} />
      )}

      <CategoryFilter
        categories={categories.map((item) => item.arabicCategory)}
        selectedCategory={category?.arabicCategory ?? "الكل"}
        getCategoryHref={(arabicCategory) => {
          const target = categories.find((item) => item.arabicCategory === arabicCategory);
          return target ? `/${locale}/fonts/${target.slug}` : `/${locale}`;
        }}
        labels={{
          الكل: isFrench ? "Toutes" : "All",
          ...Object.fromEntries(categories.map((item) => [item.arabicCategory, categoryLabelFor(item.arabicCategory, locale)])),
        }}
        navLabel={homeCopy.allCategories}
      />

      {category ? (
        <section className="container mx-auto px-3 pt-4 md:px-4 md:pt-6">
          <h1 className="mb-2 text-2xl font-bold md:text-3xl">{heading}</h1>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{intro}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={isFrench ? "Usages courants" : "Common uses"}>
            {category.uses.map((use) => (
              <li key={use} className="rounded-md bg-muted px-3 py-1 text-sm">{use}</li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="container mx-auto px-3 pb-2 pt-4 md:px-4 md:pt-8">
          <div className={search ? "" : "grid gap-4 md:grid-cols-2 md:gap-6"}>
            {!search && <div className="md:order-2"><HomeHero locale={locale} /></div>}
            <div className="flex flex-col justify-center">
              <h1 className="mb-2 text-balance text-2xl font-bold leading-snug md:mb-3 md:text-4xl md:leading-snug">{heading}</h1>
              <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{intro}</p>
            </div>
          </div>
          {!search && <ToolTiles tools={homeCopy.tools.map((tool) => ({ href: tool.href, icon: tool.icon, title: tool.title, text: tool.description }))} />}
        </section>
      )}

      <main className="container mx-auto px-3 py-4 md:px-4 md:py-6">
        <section aria-live="polite">
          {isLoading ? (
            <div aria-busy="true" aria-label={homeCopy.loading}><FontGridSkeleton count={PAGE_SIZE} /></div>
          ) : isError ? (
            <div className="py-10 text-center">
              <p className="text-muted-foreground">{homeCopy.error}</p>
              <button className="mt-3 underline underline-offset-4" onClick={() => refetch()}>
                {homeCopy.retry}
              </button>
            </div>
          ) : fonts.length === 0 ? (
            <p className="py-10 text-center text-muted-foreground">{homeCopy.noResults}</p>
          ) : (
            <>
              <p className="mb-3 border-b pb-3 text-xs text-muted-foreground md:mb-4 md:text-sm">
                {isFrench
                  ? `Affichage ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, total)} sur ${total} ${homeCopy.familyCountLabel(total)} (${fonts.length} ${homeCopy.fileCountLabel(fonts.length)})`
                  : `Showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, total)} of ${total} ${homeCopy.familyCountLabel(total)} (${fonts.length} ${homeCopy.fileCountLabel(fonts.length)})`}
              </p>
              <FontGrid>
                {currentGroups.map((group) => (
                  <FontListItem
                    key={group.primary.id}
                    {...group.primary}
                    locale={locale}
                    categoryLabel={categoryLabelFor(group.primary.category, locale)}
                    previewText={previewText}
                    fontSize={previewSize}
                    variantCount={group.variants.length}
                    isFavorite={favorites.has(group.primary.id)}
                    onToggleFavorite={() => toggleFavorite(group.primary.id)}
                  />
                ))}
              </FontGrid>
              {totalPages > 1 && <Pagination locale={locale} currentPage={page} totalPages={totalPages} onPageChange={setPage} />}
            </>
          )}
        </section>

        {category?.guide && (
          <section className="mt-10 border-t pt-8">
            <h2 className="text-2xl font-bold">{isFrench ? `À propos du style ${category.name}` : `About ${category.name} fonts`}</h2>
            {category.guide.map((paragraph) => (
              <p key={paragraph} className="mt-3 max-w-3xl leading-7 text-muted-foreground">{paragraph}</p>
            ))}
          </section>
        )}

        {!category && (
          <section className="mt-10 grid gap-6 border-t pt-8 md:grid-cols-2">
            <div>
              <h2 className="text-xl font-semibold">{homeCopy.aboutHeading}</h2>
              <p className="mt-2 leading-7 text-muted-foreground">{homeCopy.about}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold">{homeCopy.licenseHeading}</h2>
              <p className="mt-2 leading-7 text-muted-foreground">{homeCopy.license}</p>
            </div>
          </section>
        )}

        {!category && (
          <>
            <section className="mt-10 border-t pt-8">
              <h2 className="text-2xl font-bold">{homeCopy.benefitsHeading}</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {homeCopy.benefits.map((item) => (
                  <li key={item.title} className="rounded-lg border p-5">
                    <span className="mb-3 block h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10 border-t pt-8">
              <h2 className="text-2xl font-bold">{homeCopy.projectGuidesHeading}</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {homeCopy.projectGuides.map((guide) => (
                  <article key={guide.title} className="rounded-lg border p-5">
                    <h3 className="font-semibold">{guide.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{guide.description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-10 border-t pt-8">
              <h2 className="text-2xl font-bold">{homeCopy.categoryGuideHeading}</h2>
              <p className="mt-2 max-w-3xl leading-7 text-muted-foreground">{homeCopy.categoryGuideIntro}</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/${locale}/fonts/${item.slug}`}
                    className="rounded-lg border p-5 transition-colors hover:bg-muted/40"
                  >
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.intro}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {item.uses.slice(0, 3).map((use) => (
                        <li key={use} className="rounded-md bg-muted px-2 py-1 text-xs">{use}</li>
                      ))}
                    </ul>
                  </Link>
                ))}
              </div>
            </section>

            <section className="mt-10 border-t pt-8">
              <h2 className="text-2xl font-bold">{homeCopy.collectionsHeading}</h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {homeCollectionEntries.map(([slug, collection]) => (
                  <Link
                    key={slug}
                    href={`/${locale}/collection/${slug}`}
                    className="rounded-lg border p-4 text-center transition-colors hover:bg-muted/40"
                  >
                    <h3 className="font-semibold">{collection.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{collection.description}</p>
                    <ul className="mt-3 flex flex-wrap justify-center gap-2">
                      {collection.useCases.slice(0, 3).map((use) => (
                        <li key={use} className="rounded-md bg-muted px-2 py-1 text-xs">{use}</li>
                      ))}
                    </ul>
                  </Link>
                ))}
              </div>
            </section>
          </>
        )}

        <section className="mt-10 border-t pt-8">
          <h2 className="text-2xl font-bold">{category ? (isFrench ? `À propos des polices arabes ${category.name}` : `About ${category.name} Arabic fonts`) : homeCopy.faqHeading}</h2>
          <div className="mt-5 space-y-5">
            {faqs.map((faq) => (
              <article key={faq.question}>
                <h3 className="font-semibold">{faq.question}</h3>
                <p className="mt-1 leading-7 text-muted-foreground">{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <IntlFooter locale={locale} />
    </div>
  );
}
