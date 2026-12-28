import { useState, type FormEvent, type ReactNode } from "react";
import { Heart, Search } from "lucide-react";
import { Link, useLocation } from "wouter";
import { LocalizedMobileMenu } from "@/components/LocalizedMobileMenu";
import { PreviewBar } from "@/components/PreviewBar";
import { Input } from "@/components/ui/input";
import { useFavorites } from "@/hooks/use-favorites";
import { ThemeToggle } from "@/components/ThemeToggle";
import { intlNav, type IntlLocale } from "@/lib/intlTools";
import { englishCategories, frenchCategories } from "@/lib/internationalContent";

const LANGUAGE_LABELS: Record<IntlLocale, string> = { en: "EN", fr: "FR", ar: "العربية" };

const HEADER_TEXT = {
  en: { home: "xfontat home", nav: "Main navigation", search: "Search fonts", placeholder: "Search fonts...", favorites: "Favorites", theme: "Toggle theme" },
  fr: { home: "Accueil xfontat", nav: "Navigation principale", search: "Rechercher une police", placeholder: "Rechercher...", favorites: "Favoris", theme: "Changer le thème" },
};

// Header shared by every English and French page, laid out like the Arabic
// Header. `languages` holds this page's path in each language it exists in.
// Pages that list fonts pass the search and preview props; on the others the
// search box opens the results on the home page.
export function IntlHeader({
  locale,
  languages,
  searchQuery,
  onSearchChange,
  previewText,
  onPreviewTextChange,
  fontSize,
  onFontSizeChange,
}: {
  locale: "en" | "fr";
  languages: Partial<Record<IntlLocale, string>>;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  previewText?: string;
  onPreviewTextChange?: (value: string) => void;
  fontSize?: number;
  onFontSizeChange?: (value: number) => void;
}) {
  const [location] = useLocation();
  const [favorites] = useFavorites();
  const [localQuery, setLocalQuery] = useState("");
  const text = HEADER_TEXT[locale];
  const nav = intlNav[locale];
  const categories = locale === "fr" ? frenchCategories : englishCategories;
  const isActive = (href: string) => location === href || (href.length > 3 && location.startsWith(`${href}/`))
    || (href === `/${locale}` && location.startsWith(`/${locale}/fonts/`));
  const menuLinks = [
    ...nav.map(({ href, label }) => ({ href, label })),
    { href: `/${locale}/favorites`, label: favorites.size > 0 ? `${text.favorites} (${favorites.size})` : text.favorites },
    ...categories.map((category) => ({ href: `/${locale}/fonts/${category.slug}`, label: category.name })),
  ];
  const languageLinks = (["ar", "en", "fr"] as const)
    .filter((lang) => lang !== locale && languages[lang])
    .map((lang) => ({ lang, href: languages[lang]!, label: LANGUAGE_LABELS[lang] }));
  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    // A full page load: the home page reads ?q= when it starts.
    if (!onSearchChange && localQuery.trim()) window.location.assign(`/${locale}?q=${encodeURIComponent(localQuery.trim())}`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className={onPreviewTextChange ? "border-b" : ""}>
        <div className="container mx-auto flex items-center justify-between gap-2 px-3 py-2 md:gap-4 md:px-4 md:py-3">
          <LocalizedMobileMenu locale={locale} links={menuLinks} languages={languageLinks} />
          <Link href={`/${locale}`} className="flex shrink-0 items-center transition-opacity hover:opacity-80" aria-label={text.home}>
            <img src="/logo-header.webp" width={267} height={80} alt="xfontat" className="h-8 w-auto md:h-10" />
          </Link>
          <nav className="hidden items-center gap-4 text-sm xl:flex" aria-label={text.nav}>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                // Two of the tools wait for a wider screen; the menu, the home page and the footer list them all.
                className={`whitespace-nowrap ${item.id === "tattoo" || item.id === "phrases" ? "hidden 2xl:block" : ""} ${isActive(item.href) ? "font-semibold text-foreground" : "text-muted-foreground transition-colors hover:text-foreground"}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <form role="search" onSubmit={submitSearch} className="relative max-w-xs flex-1 md:max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 shrink-0 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <label htmlFor="header-font-search" className="sr-only">{text.search}</label>
            <Input
              id="header-font-search"
              type="search"
              placeholder={text.placeholder}
              className="h-10 pl-10 text-sm md:text-base"
              value={onSearchChange ? searchQuery ?? "" : localQuery}
              onChange={(event) => (onSearchChange ? onSearchChange(event.target.value) : setLocalQuery(event.target.value))}
              data-testid="input-search"
            />
          </form>
          <Link
            href={`/${locale}/favorites`}
            className="relative hidden h-10 w-10 shrink-0 place-items-center rounded-md hover:bg-muted sm:grid"
            aria-label={`${text.favorites}: ${favorites.size}`}
            data-testid="link-favorites"
          >
            <Heart className="h-5 w-5" aria-hidden="true" />
            {favorites.size > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs font-semibold text-primary-foreground" aria-hidden="true">
                {favorites.size}
              </span>
            )}
          </Link>
          <div className="hidden shrink-0 gap-1 sm:flex">
            {languageLinks.map(({ lang, href, label }) => (
              <a key={lang} href={href} hrefLang={lang} className="grid h-10 min-w-10 place-items-center rounded-md border px-2 text-xs hover:bg-muted md:text-sm">
                {label}
              </a>
            ))}
          </div>
          <ThemeToggle label={text.theme} />
        </div>
      </div>
      {onPreviewTextChange && (
        <PreviewBar locale={locale} previewText={previewText ?? ""} onPreviewTextChange={onPreviewTextChange} fontSize={fontSize} onFontSizeChange={onFontSizeChange} />
      )}
    </header>
  );
}

export function IntlFooter({ locale }: { locale: "en" | "fr" }) {
  const nav = intlNav[locale];
  return (
    <footer className="mt-12 border-t">
      <div className="container mx-auto grid gap-6 px-4 py-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-bold">xfontat</p>
          <p className="mt-2 text-muted-foreground">
            {locale === "fr"
              ? "Bibliothèque gratuite de polices arabes et d'outils d'écriture arabe."
              : "A free library of Arabic fonts and Arabic writing tools."}
          </p>
        </div>
        <ul className="space-y-2">
          {nav.slice(0, 4).map((item) => (
            <li key={item.href}><Link href={item.href} className="text-muted-foreground hover:text-foreground">{item.label}</Link></li>
          ))}
        </ul>
        <ul className="space-y-2">
          {nav.slice(4).map((item) => (
            <li key={item.href}><Link href={item.href} className="text-muted-foreground hover:text-foreground">{item.label}</Link></li>
          ))}
        </ul>
        <ul className="space-y-2">
          <li><Link href={`/${locale}/about`} className="text-muted-foreground hover:text-foreground">{locale === "fr" ? "À propos" : "About"}</Link></li>
          <li><Link href={`/${locale}/privacy`} className="text-muted-foreground hover:text-foreground">{locale === "fr" ? "Confidentialité" : "Privacy"}</Link></li>
          <li><Link href={`/${locale}/terms`} className="text-muted-foreground hover:text-foreground">{locale === "fr" ? "Conditions" : "Terms"}</Link></li>
          <li><Link href={`/${locale}/copyright`} className="text-muted-foreground hover:text-foreground">{locale === "fr" ? "Droits d’auteur" : "Copyright"}</Link></li>
          <li><Link href={`/${locale}/contact`} className="text-muted-foreground hover:text-foreground">Contact</Link></li>
        </ul>
      </div>
      <p className="border-t py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} xfontat</p>
    </footer>
  );
}

// Layout for the English and French tool pages.
export function IntlShell({
  locale,
  languages,
  children,
}: {
  locale: "en" | "fr";
  languages: Partial<Record<IntlLocale, string>>;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground" dir="ltr">
      <IntlHeader locale={locale} languages={languages} />
      <main className="container mx-auto flex-1 px-4 py-8 md:py-10">{children}</main>
      <IntlFooter locale={locale} />
    </div>
  );
}

export function SectionList({ sections }: { sections: Array<{ heading: string; body: string }> }) {
  return (
    <div className="space-y-8">
      {sections.map((section) => (
        <section key={section.heading}>
          <h2 className="mb-3 text-2xl font-semibold">{section.heading}</h2>
          <p className="leading-relaxed text-muted-foreground">{section.body}</p>
        </section>
      ))}
    </div>
  );
}

export function FaqList({ heading, faqs }: { heading: string; faqs: Array<{ question: string; answer: string }> }) {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-semibold">{heading}</h2>
      <div className="space-y-5">
        {faqs.map((faq) => (
          <div key={faq.question}>
            <h3 className="mb-1 font-semibold">{faq.question}</h3>
            <p className="leading-relaxed text-muted-foreground">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
