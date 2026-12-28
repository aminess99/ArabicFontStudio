import { missesAllah, missesAllahNote } from "@/lib/fontNotes";
import { useState, useEffect, useMemo } from "react";
import { specsFaqs, specsRows } from "@/lib/fontSpecs";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Download, Heart } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { collectionFonts as collectionMembers, getCollectionBySlug } from "@/lib/collectionsData";
import { localizedCollectionGuides, localizedCollections, localizedStaticPages } from "@/lib/localizedPagesContent";
import { categoryLabelFor, englishCategories, englishHome, frenchCategories, frenchHome } from "@/lib/internationalContent";
import { blogPosts } from "@/lib/blogData";
import { fullBlogTranslations, localizedBlogPosts } from "@/lib/blogTranslations";
import { renderMarkdownToHtml } from "@shared/markdown";
import { generateFontFamily, loadFont } from "@/lib/fontLoader";
import { getFontPreviewUrl, getCanonicalFontSlug } from "@/lib/slugify";
import { detectFontFamily, groupFontsByFamily } from "@/lib/fontFamily";
import { Breadcrumb } from "@/components/Breadcrumb";
import { CollectionGuide } from "@/components/CollectionGuide";
import { FontGrid, FontGridSkeleton } from "@/components/FontGrid";
import { FontListItem } from "@/components/FontListItem";
import { Pagination } from "@/components/Pagination";
import { RelatedFontCard } from "@/components/RelatedFontCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { licenseTextUrl } from "@/lib/fontLicense";
import { toolPaths } from "@/lib/intlTools";
import { CONTACT_EMAIL, ContactForm, contactLabels } from "@/components/ContactForm";
import { IntlFooter, IntlHeader } from "@/components/IntlShell";
import { blogPostPath, blogSeo, originalBlogSlug } from "@/lib/blogSlugs";
import { getFontProfile, profileDescription } from "@/lib/fontProfiles";
import {
  fontCharacterMap,
  getLocalizedFontWeightLabel,
  getLocalizedFontPageContent,
  localizedFontDetailCopy,
  type LocalizedFontDetailCopy,
} from "@/lib/localizedFontDetails";
import { useFavorites } from "@/hooks/use-favorites";
import type { Font } from "@shared/schema";

function routeLanguagePath(path: string, locale: "en" | "fr") {
  return `/${locale}${path === "/" ? "" : path}`;
}

const categoryArticleKeywords: Record<string, string[]> = {
  "ثلث": ["ثلث", "خطوط عربية", "تصميم", "شعارات"],
  "ديواني": ["ديواني", "مزخرفة", "خطوط عربية"],
  "رقعة": ["رقعة", "خطوط عربية", "سوشال"],
  "كوفي": ["كوفي", "شعارات", "لوجو", "تصميم"],
  "نسخ": ["نسخ", "خطوط عربية", "فوتوشوب"],
  "تصميم": ["تصميم", "شعارات", "فوتوشوب", "سوشال"],
  "خطوط الحرة": ["غرافيتي", "خطوط حرة", "تصميم", "شعارات"],
  "فوتوشوب": ["فوتوشوب", "تصميم", "سوشال"],
  "نستعليق": ["نستعليق", "فارسي", "خطوط عربية"],
};

function LocalizedFontVariantCard({
  font,
  locale,
  previewText,
  copy,
}: {
  font: Font;
  locale: "en" | "fr";
  previewText: string;
  copy: LocalizedFontDetailCopy;
}) {
  const [loaded, setLoaded] = useState(false);
  const family = generateFontFamily(font.name);
  const detailsPath = `/${locale}/font/${getCanonicalFontSlug(font)}`;

  useEffect(() => {
    let active = true;
    loadFont(family, font.fileUrl)
      .then(() => {
        if (active) setLoaded(true);
      })
      .catch(() => {
        if (active) setLoaded(false);
      });
    return () => {
      active = false;
    };
  }, [family, font.fileUrl]);

  return (
    <article className="rounded-lg border p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold">
            <Link href={detailsPath} className="hover:underline">{font.name}</Link>
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{getLocalizedFontWeightLabel(font.name, locale)}</p>
        </div>
        <span className="text-xs text-muted-foreground">{font.fileFormat || copy.notListed}</span>
      </div>
      <p
        className="mt-4 break-words rounded bg-muted/30 p-3 text-center text-2xl leading-relaxed"
        lang="ar"
        dir="rtl"
        style={{ fontFamily: loaded ? family : "inherit" }}
      >
        {previewText}
      </p>
      <a className="mt-4 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground" href={font.fileUrl} download={font.fileName}>
        {copy.download}
      </a>
    </article>
  );
}

export default function LocalizedContentPage() {
  const pathname = typeof window === "undefined" ? "/en/about" : window.location.pathname;
  const locale: "en" | "fr" = pathname.startsWith("/fr/") || pathname === "/fr" ? "fr" : "en";
  const rawPath = pathname.replace(/^\/(en|fr)(?=\/|$)/, "") || "/";
  const fontSlug = rawPath.match(/^\/font\/([^/]+)$/)?.[1];
  const collectionSlug = rawPath.match(/^\/collection\/([^/]+)$/)?.[1];
  const requestedBlogSlug = rawPath.match(/^\/blog\/([^/]+)$/)?.[1];
  const blogSlug = requestedBlogSlug ? originalBlogSlug(locale, requestedBlogSlug) : undefined;
  const isBlogIndex = rawPath === "/blog";
  const blogPost = blogSlug ? blogPosts.find((post) => post.slug === blogSlug) : undefined;
  const summaryBlogPost = blogSlug ? localizedBlogPosts[locale][blogSlug] : undefined;
  const fullTranslation = blogSlug ? fullBlogTranslations[blogSlug]?.[locale] : undefined;
  const localizedBlogPost = fullTranslation
    ? { ...fullTranslation, summary: fullTranslation.excerpt }
    : summaryBlogPost;
  const localizedBlogContent = fullTranslation?.content || summaryBlogPost?.summary || "";
  const isDesign = rawPath === "/design-fonts";
  const staticPageKey = rawPath.slice(1) as "about" | "contact" | "privacy" | "terms" | "copyright";
  const staticPage = ["about", "contact", "privacy", "terms", "copyright"].includes(staticPageKey)
    ? localizedStaticPages[locale][staticPageKey]
    : undefined;
  const collectionData = collectionSlug ? getCollectionBySlug(collectionSlug) : undefined;
  const translatedCollection = collectionSlug ? localizedCollections[locale][collectionSlug] : undefined;
  const categoriesParam = collectionData?.categories.map((category) => encodeURIComponent(category)).join(",") || "";
  const [typedText, setPreviewText] = useState<string>();
  const [previewSize, setPreviewSize] = useState(48);
  const [searchQuery, setSearchQuery] = useState("");
  const [collectionPage, setCollectionPage] = useState(1);
  const [favorites, setFavorites] = useFavorites();

  const { data: font, isLoading: fontLoading } = useQuery<Font>({
    queryKey: [`/api/fonts/by-slug/${fontSlug}`],
    enabled: Boolean(fontSlug),
    retry: false,
  });
  const { data: collectionFonts = [], isLoading: collectionLoading } = useQuery<Font[]>({
    queryKey: [`/api/fonts?categories=${categoriesParam}`],
    enabled: Boolean(categoriesParam),
  });
  const { data: sameCategoryFonts = [] } = useQuery<Font[]>({
    queryKey: [`/api/fonts?category=${encodeURIComponent(font?.category || "")}`],
    enabled: Boolean(font?.category),
  });

  const previewText = typedText ?? (font && missesAllah(font) ? "الخط العربي جمال وإبداع" : "بسم الله الرحمن الرحيم");

  const filteredCollectionFonts = useMemo(
    () => (collectionData ? collectionMembers(collectionData, collectionFonts) : collectionFonts)
      .filter((item) => !searchQuery.trim()
        || item.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
        || item.nameArabic.includes(searchQuery.trim())
        || Boolean(item.designer?.toLowerCase().includes(searchQuery.trim().toLowerCase())))
      .sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime()),
    [collectionData, collectionFonts, searchQuery],
  );
  const groupedCollectionFonts = useMemo(() => groupFontsByFamily(filteredCollectionFonts), [filteredCollectionFonts]);
  const collectionPageSize = 15;
  const collectionPageCount = Math.ceil(groupedCollectionFonts.length / collectionPageSize);
  const currentCollectionGroups = groupedCollectionFonts.slice(
    (collectionPage - 1) * collectionPageSize,
    collectionPage * collectionPageSize,
  );

  useEffect(() => {
    setCollectionPage(1);
  }, [searchQuery, collectionSlug]);

  useEffect(() => {
    if (font) loadFont(generateFontFamily(font.name), font.fileUrl);
  }, [font]);

  const canonicalPath = routeLanguagePath(rawPath, locale);
  const arabicPath = blogSlug ? `/blog/${blogSlug}` : rawPath;
  const currentLabel = locale === "fr";
  const homeCopy = currentLabel ? frenchHome : englishHome;
  const fontLabels = localizedFontDetailCopy[locale];
  const localizedFont = font ? getLocalizedFontPageContent(font, locale) : undefined;
  const fontSpecRows = font ? specsRows(locale, font) : [];
  const fontFaqs = localizedFont && font ? [...specsFaqs(locale, font), ...localizedFont.faqs] : [];
  const fontProfile = font && !font.duplicateOf ? getFontProfile(font.slug) : undefined;
  const fontFamily = font ? detectFontFamily(font.name) : "";
  const familyVariants = font
    ? sameCategoryFonts.filter((item) => item.id !== font.id && detectFontFamily(item.name) === fontFamily)
    : [];
  const relatedFonts = font
    ? sameCategoryFonts.filter((item) => item.id !== font.id && !item.duplicateOf && detectFontFamily(item.name) !== fontFamily).slice(0, 6)
    : [];
  const articleKeywords = font ? (categoryArticleKeywords[font.category] || ["خطوط عربية"]) : [];
  const relatedArticles = font
    ? blogPosts
      .filter((post) => articleKeywords.some((keyword) => post.title.includes(keyword) || post.keywords.some((item) => item.includes(keyword))))
      .slice(0, 3)
      .flatMap((post) => {
        const translation = fullBlogTranslations[post.slug]?.[locale] || localizedBlogPosts[locale][post.slug];
        return translation ? [{ slug: post.slug, title: translation.title, excerpt: translation.excerpt }] : [];
      })
    : [];
  const pageCategories = locale === "fr" ? frenchCategories : englishCategories;
  const collectionFaqs = translatedCollection && collectionData
    ? currentLabel
      ? [
          {
            question: `Comment choisir une police dans « ${translatedCollection.title} » ?`,
            answer: "Prévisualisez le texte exact à sa taille prévue et vérifiez sa lisibilité. Consultez la fiche du fichier avant de le choisir.",
          },
          {
            question: "Puis-je utiliser ces polices à des fins commerciales ?",
            answer: "Les droits d’utilisation varient selon chaque fichier. Consultez sa licence et sa source avant tout usage commercial ou redistribution.",
          },
          {
            question: "Quels formats de fichiers sont disponibles ?",
            answer: "Les formats varient d’un fichier à l’autre. Consultez la fiche de chaque police pour vérifier son format et sa compatibilité.",
          },
        ]
      : [
          {
            question: `How should I choose a font from “${translatedCollection.title}”?`,
            answer: "Preview the exact text at its intended size and check readability. Review the individual file page before choosing a font.",
          },
          {
            question: "Can I use these fonts commercially?",
            answer: "Usage rights vary by file. Check its license and source before commercial use or redistribution.",
          },
          {
            question: "Which file formats are available?",
            answer: "Formats vary by file. Open each font’s detail page to check its format and compatibility.",
          },
        ]
    : [];
  const languagePaths = {
    ar: arabicPath,
    en: blogSlug ? blogPostPath("en", blogSlug) : routeLanguagePath(rawPath, "en"),
    fr: blogSlug ? blogPostPath("fr", blogSlug) : routeLanguagePath(rawPath, "fr"),
  };
  const alternates = [
    { lang: "en", href: `https://xfontat.com${languagePaths.en}` },
    { lang: "fr", href: `https://xfontat.com${languagePaths.fr}` },
    { lang: "ar", href: `https://xfontat.com${arabicPath}` },
  ];

  let title = staticPage?.title || (currentLabel ? "xfontat" : "xfontat");
  let description = staticPage?.description || "";
  if (font && localizedFont) {
    title = localizedFont.title;
    description = (locale === "en" && fontProfile && profileDescription(font!.slug, "en")) || localizedFont.description;
  } else if (translatedCollection) {
    title = `${translatedCollection.title} | xfontat`;
    description = translatedCollection.description;
  } else if (isDesign) {
    title = currentLabel ? "Polices arabes de design | xfontat" : "Arabic design fonts | xfontat";
    description = currentLabel
      ? "Parcourez les fichiers de polices arabes de la catégorie design et vérifiez leurs détails."
      : "Browse Arabic font files in the design category and review their details.";
  } else if (isBlogIndex) {
    title = currentLabel ? "Conseils sur les polices arabes | xfontat" : "Arabic font guides | xfontat";
    description = currentLabel
      ? "Guides pratiques pour choisir et utiliser des polices arabes dans vos projets."
      : "Practical guides to choosing and using Arabic fonts in your projects.";
  } else if (blogPost && localizedBlogPost) {
    const seo = blogSeo(locale, blogPost.slug, localizedBlogPost.title, localizedBlogPost.excerpt);
    title = `${seo.title} | xfontat`;
    description = seo.description;
  }

  const schema = font && localizedFont
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CreativeWork",
            name: font.name,
            alternateName: font.nameArabic,
            description,
            url: `https://xfontat.com${canonicalPath}`,
            inLanguage: locale,
            genre: localizedFont.categoryName,
            encodingFormat: font.fileFormat || undefined,
            isBasedOn: font.sourceUrl || undefined,
            contentUrl: `https://xfontat.com${font.fileUrl}`,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: currentLabel ? "Accueil" : "Home",
                item: `https://xfontat.com/${locale}`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: localizedFont.categoryName,
                item: `https://xfontat.com/${locale}/fonts/${localizedFont.category?.slug || "kufi"}`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: font.name,
                item: `https://xfontat.com${canonicalPath}`,
              },
            ],
          },
          ...(familyVariants.length ? [{
            "@type": "ItemList",
            name: fontLabels.variantsHeading,
            numberOfItems: familyVariants.length,
            itemListElement: familyVariants.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: `${item.name} — ${getLocalizedFontWeightLabel(item.name, locale)}`,
              url: `https://xfontat.com/${locale}/font/${getCanonicalFontSlug(item)}`,
            })),
          }] : []),
          ...(relatedFonts.length ? [{
            "@type": "ItemList",
            name: fontLabels.relatedHeading,
            numberOfItems: relatedFonts.length,
            itemListElement: relatedFonts.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              url: `https://xfontat.com/${locale}/font/${getCanonicalFontSlug(item)}`,
            })),
          }] : []),
          {
            "@type": "FAQPage",
            mainEntity: fontFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
          ...(relatedArticles.length ? [{
            "@type": "ItemList",
            name: fontLabels.relatedArticlesHeading,
            numberOfItems: relatedArticles.length,
            itemListElement: relatedArticles.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.title,
              url: `https://xfontat.com${blogPostPath(locale, item.slug)}`,
            })),
          }] : []),
        ],
      }
    : translatedCollection && collectionData
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: translatedCollection.title,
              description: translatedCollection.description,
              url: `https://xfontat.com${canonicalPath}`,
              inLanguage: locale,
              numberOfItems: groupedCollectionFonts.length,
              keywords: collectionData.keywords.join(", "),
            },
            {
              "@type": "ItemList",
              name: translatedCollection.title,
              numberOfItems: groupedCollectionFonts.length,
              itemListElement: groupedCollectionFonts.map((group, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: group.family,
                url: `https://xfontat.com/${locale}/font/${getCanonicalFontSlug(group.primary)}`,
              })),
            },
            {
              "@type": "FAQPage",
              mainEntity: collectionFaqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ],
        }
    : {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: title,
        description,
        url: `https://xfontat.com${canonicalPath}`,
        inLanguage: locale,
      };

  const collectionGuide = collectionSlug ? localizedCollectionGuides[locale][collectionSlug] : undefined;
  const toggleFavorite = (fontId: string) => setFavorites((current) => {
    const next = new Set(current);
    if (next.has(fontId)) next.delete(fontId);
    else next.add(fontId);
    return next;
  });
  const pageTitle = staticPage?.title;
  const notFound = !fontSlug && !collectionSlug && !staticPage && !isDesign && !isBlogIndex && !(blogPost && localizedBlogPost);

  return (
    <div className="min-h-screen bg-background text-foreground" dir="ltr">
      <SEOHead
        title={title}
        description={description}
        path={canonicalPath}
        canonicalPath={font?.duplicateOf ? `/${locale}/font/${font.duplicateOf}` : undefined}
        schema={schema}
        lang={locale}
        direction="ltr"
        alternates={alternates}
      />
      <IntlHeader
        locale={locale}
        languages={languagePaths}
        {...(collectionSlug ? {
          searchQuery,
          onSearchChange: setSearchQuery,
          previewText,
          onPreviewTextChange: setPreviewText,
          fontSize: previewSize,
          onFontSizeChange: setPreviewSize,
        } : {})}
      />
      {translatedCollection && (
        <Breadcrumb dir="ltr" items={[{ label: currentLabel ? "Accueil" : "Home", href: `/${locale}` }, { label: translatedCollection.title, href: canonicalPath }]} />
      )}
      <main className={`container mx-auto px-3 py-6 md:px-4 md:py-8 ${fontSlug || collectionSlug ? "" : "max-w-5xl"}`}>
        {fontSlug ? (
          fontLoading ? <p>{currentLabel ? "Chargement…" : "Loading…"}</p> : !font ? (
            <section><h1 className="text-3xl font-bold">{currentLabel ? "Police introuvable" : "Font not found"}</h1><Link className="mt-4 inline-block underline" href={`/${locale}`}>{currentLabel ? "Retour à l’accueil" : "Return home"}</Link></section>
          ) : (
            <article>
              <div className="mb-6 [&_.container]:max-w-none [&_.container]:px-0">
                <Breadcrumb
                  dir="ltr"
                  items={[
                    { label: currentLabel ? "Accueil" : "Home", href: `/${locale}` },
                    ...(localizedFont?.category ? [{ label: localizedFont.categoryName, href: `/${locale}/fonts/${localizedFont.category.slug}` }] : []),
                    { label: font.name, href: canonicalPath },
                  ]}
                />
              </div>
              <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
                <div className="min-w-0">
                  <h1 className="text-2xl font-bold md:text-3xl">{fontLabels.heading(font.name)}</h1>
                  {font.nameArabic !== font.name && <p className="mt-2 text-lg text-muted-foreground"><span lang="ar" dir="rtl">{font.nameArabic}</span></p>}
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{localizedFont?.summary}</p>

                  <section className="mt-6" aria-label={fontLabels.previewSizesHeading}>
                    <p
                      className="break-words rounded-lg bg-muted/40 p-6"
                      lang="ar"
                      dir="rtl"
                      style={{ fontFamily: generateFontFamily(font.name), fontSize: "clamp(32px, 9vw, 48px)", lineHeight: 1.6 }}
                      data-testid="text-font-preview"
                    >
                      {previewText}
                    </p>
                    <label className="mt-4 block text-sm text-muted-foreground" htmlFor="localized-font-preview">{fontLabels.previewLabel}</label>
                    <Input
                      id="localized-font-preview"
                      className="mt-2 text-base"
                      placeholder={fontLabels.previewPlaceholder}
                      value={previewText}
                      onChange={(event) => setPreviewText(event.target.value)}
                      dir="auto"
                    />
                    <div className="mt-6 rounded-lg border p-5 sm:p-6">
                      <h2 className="mb-4 text-xl font-bold">{fontLabels.previewSizesHeading}</h2>
                      <div className="grid gap-5">
                        {[48, 32, 20, 14].map((size, index) => (
                          <div key={size}>
                            <p className="mb-1 text-xs text-muted-foreground">{fontLabels.previewSizeLabels[index]} ({size}px)</p>
                            <p
                              className="break-words"
                              lang="ar"
                              dir="rtl"
                              style={{ fontFamily: generateFontFamily(font.name), fontSize: `${size}px`, lineHeight: 1.6 }}
                            >
                              {previewText}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild size="lg" className="h-auto min-h-11 max-w-full basis-full whitespace-normal py-2 text-base sm:basis-auto">
                      <a href={font.fileUrl} download={font.fileName} data-testid="button-download-font">
                        <Download className="me-2 h-5 w-5 shrink-0" aria-hidden="true" />
                        {currentLabel ? `Télécharger ${font.name}` : `Download ${font.name}`}
                      </a>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="flex-1 text-base sm:flex-none">
                      <Link href={`${toolPaths.generator[locale]}?font=${encodeURIComponent(font.duplicateOf || font.slug)}`} data-testid="link-write-with-font">
                        {currentLabel ? "Écrire avec cette police" : "Write with this font"}
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className={favorites.has(font.id) ? "border-red-500 text-red-500" : ""}
                      onClick={() => toggleFavorite(font.id)}
                      aria-label={favorites.has(font.id) ? fontLabels.removeFavorite : fontLabels.addFavorite}
                      aria-pressed={favorites.has(font.id)}
                      data-testid="button-favorite"
                    >
                      <Heart className={`h-5 w-5 ${favorites.has(font.id) ? "fill-current" : ""}`} aria-hidden="true" />
                    </Button>
                  </div>

              <section className="mt-8 rounded-lg border p-5 sm:p-6" aria-labelledby="font-details-heading">
                <h2 id="font-details-heading" className="text-xl font-semibold">{fontLabels.detailsHeading}</h2>
                <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                  <div><dt className="text-sm text-muted-foreground">{fontLabels.nameLabel}</dt><dd className="mt-1 font-medium">{font.name}</dd></div>
                  <div><dt className="text-sm text-muted-foreground">{fontLabels.arabicNameLabel}</dt><dd className="mt-1 font-medium" lang="ar" dir="rtl">{font.nameArabic}</dd></div>
                  <div>
                    <dt className="text-sm text-muted-foreground">{fontLabels.categoryLabel}</dt>
                    <dd className="mt-1 font-medium"><Link className="underline underline-offset-4" href={`/${locale}/fonts/${localizedFont?.category?.slug || "kufi"}`}>{localizedFont?.categoryName}</Link></dd>
                  </div>
                  <div><dt className="text-sm text-muted-foreground">{fontLabels.formatLabel}</dt><dd className="mt-1 font-medium">{font.fileFormat || fontLabels.notListed}</dd></div>
                  <div><dt className="text-sm text-muted-foreground">{fontLabels.styleLabel}</dt><dd className="mt-1 font-medium">{localizedFont?.style || fontLabels.notListed}</dd></div>
                  {font.designer && <div><dt className="text-sm text-muted-foreground">{fontLabels.designerLabel}</dt><dd className="mt-1 font-medium">{font.designer}</dd></div>}
                  <div className="sm:col-span-2">
                    <dt className="text-sm text-muted-foreground">{fontLabels.licenseLabel}</dt>
                    <dd className="mt-1 font-medium">
                      {font.license
                        ? <a className="underline underline-offset-4" href={licenseTextUrl(font.license)} target="_blank" rel="noopener noreferrer">{font.license}</a>
                        : currentLabel
                          ? "Non vérifiée. Renseignez-vous auprès du créateur ou de la source avant tout usage commercial."
                          : "Not verified. Check with the designer or original source before commercial use."}
                    </dd>
                  </div>
                  {font.copyright && <div className="sm:col-span-2"><dt className="text-sm text-muted-foreground">{fontLabels.copyrightLabel}</dt><dd className="mt-1">{font.copyright}</dd></div>}
                  {font.sourceUrl && (
                    <div>
                      <dt className="text-sm text-muted-foreground">{fontLabels.sourceLabel}</dt>
                      <dd className="mt-1"><a className="underline underline-offset-4" href={font.sourceUrl} target="_blank" rel="noopener noreferrer">{fontLabels.sourceLabel}</a></dd>
                    </div>
                  )}
                  {font.licenseNotice && (
                    <div className="sm:col-span-2 border-t pt-4">
                      <h3 className="font-semibold">{fontLabels.licenseNoticeHeading}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{fontLabels.licenseNoticeIntro}</p>
                      <details className="mt-3 rounded-md border p-3">
                        <summary className="cursor-pointer text-sm font-medium">{fontLabels.licenseNoticeHeading}</summary>
                        <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed" lang="ar">{font.licenseNotice}</p>
                      </details>
                    </div>
                  )}
                </dl>
              </section>

              {fontSpecRows.length ? (
                <section className="mt-8 rounded-lg border p-5 sm:p-6" aria-labelledby="font-specs-heading">
                  <h2 id="font-specs-heading" className="text-xl font-semibold">{locale === "fr" ? "Caractéristiques de la police" : "Font specifications"}</h2>
                  <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                    {fontSpecRows.map(([label, value]) => (
                      <div key={label} className="flex flex-wrap gap-2">
                        <dt className="text-muted-foreground">{label}:</dt>
                        <dd className="font-medium">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ) : null}

              <section className="mt-8 rounded-lg border p-5 sm:p-6" aria-labelledby="font-about-heading">
                <h2 id="font-about-heading" className="text-xl font-semibold">{fontLabels.aboutHeading}</h2>
                {locale === "en" && fontProfile?.en.map((paragraph) => (
                  <p key={paragraph} className="mt-3 max-w-3xl leading-7">{paragraph}</p>
                ))}
                <p className="mt-3 max-w-3xl leading-7">{localizedFont?.categoryDescription}</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  {fontLabels.softwareCompatibility}
                </p>
              </section>

              {localizedFont?.useCases.length ? (
                <section className="mt-8 rounded-lg border p-5 sm:p-6" aria-labelledby="font-uses-heading">
                  <h2 id="font-uses-heading" className="text-xl font-semibold">{fontLabels.usesHeading}</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {localizedFont.useCases.map((useCase) => <li key={useCase} className="rounded-md bg-muted px-3 py-1.5 text-sm">{useCase}</li>)}
                  </ul>
                </section>
              ) : null}

              {missesAllah(font) && (
                <p className="mt-8 rounded-md border border-amber-500/40 bg-amber-500/10 p-3 text-sm">{missesAllahNote(locale)}</p>
              )}

              <section className="mt-8 rounded-lg border p-5 sm:p-6" aria-labelledby="font-install-heading">
                <h2 id="font-install-heading" className="text-xl font-semibold">{fontLabels.installHeading}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{fontLabels.installIntro}</p>
                <div className="mt-5 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="font-semibold">{fontLabels.windowsHeading}</h3>
                    <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
                      {fontLabels.installSteps.windows.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  </div>
                  <div>
                    <h3 className="font-semibold">{fontLabels.macHeading}</h3>
                    <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
                      {fontLabels.installSteps.mac.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  </div>
                </div>
              </section>

              <p className="mt-4 text-sm">
                <Link href={`/${locale}/copyright`} className="text-muted-foreground underline underline-offset-4 hover:text-foreground">
                  {currentLabel ? "Vous détenez les droits de cette police ? Signalez-le" : "Do you own the rights to this font? Let us know"}
                </Link>
              </p>

              <section className="mt-8 rounded-lg border p-5 sm:p-6" aria-labelledby="font-character-map-heading">
                <h2 id="font-character-map-heading" className="text-xl font-semibold">{fontLabels.characterMapHeading}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{fontLabels.characterMapIntro}</p>
                <div className="mt-5 space-y-2">
                  {fontCharacterMap.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex flex-wrap justify-center gap-1">
                      {row.map((character, characterIndex) => (
                        <span
                          key={`${rowIndex}-${characterIndex}`}
                          className="flex h-9 w-9 items-center justify-center rounded border text-sm"
                          lang={/[ء-ي]/.test(character) ? "ar" : "en"}
                          dir={/[ء-ي]/.test(character) ? "rtl" : "ltr"}
                          style={{ fontFamily: generateFontFamily(font.name) }}
                        >
                          {character}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
                <figure className="mt-6 border-t pt-5">
                  <figcaption className="mb-3 text-center text-sm font-medium">{fontLabels.characterMapImageCaption}</figcaption>
                  <img
                    src={getFontPreviewUrl(font)}
                    alt={fontLabels.characterMapImageAlt(font.name)}
                    width={1400}
                    height={760}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full rounded-md border bg-white"
                  />
                </figure>
              </section>

              {fontFaqs.length ? (
                <section className="mt-8 rounded-lg border p-5 sm:p-6" aria-labelledby="font-faq-heading">
                  <h2 id="font-faq-heading" className="text-xl font-semibold">{fontLabels.categoryFaqHeading}</h2>
                  <div className="mt-4 space-y-5">
                    {fontFaqs.map((faq) => (
                      <div key={faq.question}>
                        <h3 className="font-medium">{faq.question}</h3>
                        <p className="mt-1 leading-7 text-muted-foreground">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}

              {familyVariants.length > 0 && (
                <section className="mt-8 rounded-lg border p-5 sm:p-6" aria-labelledby="family-variants-heading">
                  <h2 id="family-variants-heading" className="text-xl font-semibold">{fontLabels.variantsHeading}</h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {familyVariants.map((variant) => (
                      <LocalizedFontVariantCard
                        key={variant.id}
                        font={variant}
                        locale={locale}
                        previewText={previewText}
                        copy={fontLabels}
                      />
                    ))}
                  </div>
                </section>
              )}

              {relatedFonts.length > 0 && (
                <section className="mt-8 rounded-lg border p-5 sm:p-6" aria-labelledby="related-fonts-heading">
                  <h2 id="related-fonts-heading" className="text-xl font-semibold">{fontLabels.relatedHeading}</h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {relatedFonts.map((item) => <RelatedFontCard key={item.id} font={item} locale={locale} previewText="بسم الله الرحمن الرحيم" />)}
                  </div>
                  {localizedFont?.category?.slug && (
                    <Link className="mt-4 inline-block text-sm underline underline-offset-4" href={`/${locale}/fonts/${localizedFont.category.slug}`}>
                      {fontLabels.browseCategory(localizedFont.categoryName)}
                    </Link>
                  )}
                </section>
              )}
              {relatedArticles.length > 0 && (
                <section className="mt-8 rounded-lg border p-5 sm:p-6" aria-labelledby="related-articles-heading">
                  <h2 id="related-articles-heading" className="text-xl font-semibold">{fontLabels.relatedArticlesHeading}</h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {relatedArticles.map((article) => (
                      <article key={article.slug} className="rounded-md border p-4">
                        <h3 className="font-medium">
                          <Link className="hover:underline" href={blogPostPath(locale, article.slug)}>{article.title}</Link>
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{article.excerpt}</p>
                      </article>
                    ))}
                  </div>
                </section>
              )}
                </div>
                <aside className="self-start space-y-5 lg:sticky lg:top-24">
                  <section className="rounded-lg border p-5 sm:p-6" aria-labelledby="font-categories-heading">
                    {localizedFont?.category && (
                      <>
                        <h2 className="mb-3 text-lg font-semibold">{fontLabels.categoryLabel}</h2>
                        <Link href={`/${locale}/fonts/${localizedFont.category.slug}`} className="inline-block rounded-md bg-muted px-3 py-1.5 text-sm hover:bg-muted/70">{localizedFont.categoryName}</Link>
                      </>
                    )}
                    <h2 id="font-categories-heading" className="mb-3 mt-6 text-lg font-semibold">{fontLabels.categoriesHeading}</h2>
                    <ul className="flex flex-wrap gap-2 text-sm">
                      {pageCategories.filter((item) => item.arabicCategory !== font.category).map((item) => (
                        <li key={item.slug}>
                          <Link href={`/${locale}/fonts/${item.slug}`} className="inline-block rounded-md bg-muted px-3 py-1.5 hover:bg-muted/70">
                            {categoryLabelFor(item.arabicCategory, locale)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Button asChild className="mt-6 w-full">
                      <a href={font.fileUrl} download={font.fileName}>
                        <Download className="me-2 h-4 w-4" aria-hidden="true" />
                        {fontLabels.download}
                      </a>
                    </Button>
                    <p className="mt-2 text-center text-xs text-muted-foreground">{fontLabels.formatLabel}: {font.fileFormat || fontLabels.notListed}</p>
                  </section>
                </aside>
              </div>
            </article>
          )
        ) : translatedCollection && collectionData ? (
          <section>
            <h1 className="text-2xl font-bold md:text-3xl">{translatedCollection.title}</h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">{translatedCollection.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {translatedCollection.useCases.map((use) => <li key={use} className="rounded-md bg-muted px-3 py-1 text-sm">{use}</li>)}
            </ul>
            <div className="mt-4">{collectionGuide && <CollectionGuide guide={collectionGuide} />}</div>
            {collectionLoading ? (
              <FontGridSkeleton />
            ) : groupedCollectionFonts.length === 0 ? (
              <p className="py-10 text-center text-muted-foreground">{homeCopy.noResults}</p>
            ) : (
              <>
                <p className="mb-3 mt-4 border-b pb-3 text-xs text-muted-foreground md:mb-4 md:text-sm">
                  {currentLabel
                    ? `Familles de polices ${(collectionPage - 1) * collectionPageSize + 1}–${Math.min(collectionPage * collectionPageSize, groupedCollectionFonts.length)} sur ${groupedCollectionFonts.length} ${homeCopy.familyCountLabel(groupedCollectionFonts.length)} (${filteredCollectionFonts.length} ${homeCopy.fileCountLabel(filteredCollectionFonts.length)})`
                    : `Showing font families ${(collectionPage - 1) * collectionPageSize + 1}–${Math.min(collectionPage * collectionPageSize, groupedCollectionFonts.length)} of ${groupedCollectionFonts.length} ${homeCopy.familyCountLabel(groupedCollectionFonts.length)} (${filteredCollectionFonts.length} ${homeCopy.fileCountLabel(filteredCollectionFonts.length)})`}
                </p>
                <FontGrid>
                  {currentCollectionGroups.map((group) => (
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
                {collectionPageCount > 1 && <Pagination locale={locale} currentPage={collectionPage} totalPages={collectionPageCount} onPageChange={setCollectionPage} />}
              </>
            )}
            <section className="mt-12 rounded-lg border p-6">
              <h2 className="text-xl font-bold">{currentLabel ? `Questions fréquentes sur ${translatedCollection.title}` : `Common questions about ${translatedCollection.title}`}</h2>
              <div className="mt-4 space-y-5">
                {collectionFaqs.map((faq) => (
                  <article key={faq.question}>
                    <h3 className="font-semibold">{faq.question}</h3>
                    <p className="mt-1 leading-7 text-muted-foreground">{faq.answer}</p>
                  </article>
                ))}
              </div>
            </section>
            <section className="mt-8">
              <h2 className="text-xl font-bold">{currentLabel ? "Parcourir d’autres collections" : "Browse other collections"}</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
                {Object.entries(localizedCollections[locale])
                  .filter(([slug]) => slug !== collectionSlug)
                  .slice(0, 8)
                  .map(([slug, item]) => (
                    <Link key={slug} href={`/${locale}/collection/${slug}`} className="rounded-lg border p-3 text-center hover:bg-muted">
                      <span className="text-sm font-medium">{item.title}</span>
                    </Link>
                  ))}
              </div>
            </section>
          </section>
        ) : isDesign ? (
          <section>
            <h1 className="text-3xl font-bold">{currentLabel ? "Polices arabes de design" : "Arabic design fonts"}</h1>
            <p className="mt-3 leading-7 text-muted-foreground">{description}</p>
            <Link className="mt-5 inline-block rounded-md border px-4 py-2" href={`/${locale}/fonts/tasmeem`}>
              {currentLabel ? "Parcourir les polices de design" : "Browse design fonts"}
            </Link>
          </section>
        ) : isBlogIndex ? (
          <section>
            <h1 className="text-3xl font-bold">{currentLabel ? "Guides sur les polices arabes" : "Arabic font guides"}</h1>
            <p className="mt-3 text-muted-foreground">
              {currentLabel ? "Conseils pratiques pour comparer les fichiers, les formats et les licences." : "Practical guidance for comparing font files, formats, and licenses."}
            </p>
            <div className="mt-7 space-y-4">
              {blogPosts.map((post) => {
                const translation = fullBlogTranslations[post.slug]?.[locale] || localizedBlogPosts[locale][post.slug];
                if (!translation) return null;
                return (
                  <article key={post.slug} className="rounded-lg border p-5">
                    <h2 className="text-xl font-semibold">
                      <Link className="hover:underline" href={blogPostPath(locale, post.slug)}>{translation.title}</Link>
                    </h2>
                    <p className="mt-2 leading-7 text-muted-foreground">{translation.excerpt}</p>
                    <p className="mt-3 text-xs text-muted-foreground">
                      {new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric" }).format(new Date(post.dateISO))}
                      {" · "}{post.readTime} {currentLabel ? "min de lecture" : "min read"}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>
        ) : blogPost && localizedBlogPost ? (
          <article>
            <h1 className="text-3xl font-bold">{localizedBlogPost.title}</h1>
            <p className="mt-3 text-lg text-muted-foreground">{localizedBlogPost.excerpt}</p>
            <div
              className="prose prose-neutral mt-8 max-w-none dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: renderMarkdownToHtml(
                localizedBlogContent
              ) }}
            />
            <Link className="mt-8 inline-block underline underline-offset-4" href={`/blog/${blogPost.slug}`} hrefLang="ar">
              {currentLabel ? "Consulter la version arabe" : "View the Arabic version"}
            </Link>
          </article>
        ) : staticPage ? (
          <article>
            <h1 className="text-3xl font-bold">{pageTitle}</h1>
            <p className="mt-3 leading-7 text-muted-foreground">{staticPage.description}</p>
            {"intro" in staticPage ? (
              <>
                <h2 className="mt-6 text-xl font-semibold">{staticPage.heading}</h2>
                <p className="mt-3 leading-7">{staticPage.intro}</p>
                <a className="mt-6 block rounded-lg border p-4 font-semibold hover:bg-muted" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                <div className="mt-8"><ContactForm labels={contactLabels[locale]} /></div>
              </>
            ) : staticPage.sections?.map((section) => (
              <section className="mt-8" key={section.heading}>
                <h2 className="text-xl font-semibold">{section.heading}</h2>
                {(section.paragraphs ?? section.body ?? []).map((paragraph) => (
                  <p key={paragraph} className="mt-3 leading-7 text-muted-foreground">{paragraph}</p>
                ))}
                {section.items && (
                  <ul className="mt-3 list-disc space-y-2 pl-6 text-muted-foreground">
                    {section.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </section>
            ))}
          </article>
        ) : notFound ? (
          <section><h1 className="text-3xl font-bold">{currentLabel ? "Page introuvable" : "Page not found"}</h1><Link className="mt-4 inline-block underline" href={`/${locale}`}>{currentLabel ? "Retour à l’accueil" : "Return home"}</Link></section>
        ) : null}
      </main>
      <IntlFooter locale={locale} />
      {fontSlug && font && (
        // Keeps the download reachable on phones, where the sidebar button sits far down the page.
        <>
          <div className="h-20 md:hidden" aria-hidden="true" />
          <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 p-3 backdrop-blur md:hidden" data-testid="bar-localized-download">
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{font.name}</p>
                <p className="text-xs text-muted-foreground">{font.fileFormat}</p>
              </div>
              <a className="inline-flex h-11 shrink-0 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground" href={font.fileUrl} download={font.fileName}>
                {localizedFontDetailCopy[locale].download}
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
