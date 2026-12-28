import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Heart } from "lucide-react";
import type { Font } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { FontGrid } from "@/components/FontGrid";
import { FontListItem } from "@/components/FontListItem";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { IntlFooter, IntlHeader } from "@/components/IntlShell";
import { categoryLabelFor } from "@/lib/internationalContent";
import { SEOHead } from "@/components/SEOHead";
import { useFavorites } from "@/hooks/use-favorites";

const TEXT = {
  ar: { title: "خطوطي المفضلة", description: "الخطوط التي حفظتها على هذا الجهاز.", stored: "تُحفظ القائمة في هذا المتصفح فقط.", loading: "جارٍ تحميل الخطوط...", error: "تعذّر تحميل الخطوط. حدّث الصفحة للمحاولة مرة أخرى.", empty: "لم تحفظ أي خط بعد. اضغط على القلب بجانب أي خط ليظهر هنا.", browse: "تصفّح الخطوط" },
  en: { title: "My favorite fonts", description: "The fonts you saved on this device.", stored: "This list is kept in this browser only.", loading: "Loading fonts...", error: "The fonts could not be loaded. Refresh the page to try again.", empty: "You have not saved any fonts yet. Press the heart next to a font to see it here.", browse: "Browse fonts" },
  fr: { title: "Mes polices favorites", description: "Les polices enregistrées sur cet appareil.", stored: "Cette liste est conservée uniquement dans ce navigateur.", loading: "Chargement des polices...", error: "Impossible de charger les polices. Actualisez la page pour réessayer.", empty: "Vous n’avez encore enregistré aucune police. Touchez le cœur à côté d’une police pour la retrouver ici.", browse: "Parcourir les polices" },
};
const LANGUAGES = { ar: "/favorites", en: "/en/favorites", fr: "/fr/favorites" };

export default function Favorites() {
  const [location] = useLocation();
  const locale = location.startsWith("/en/") ? "en" : location.startsWith("/fr/") ? "fr" : "ar";
  const text = TEXT[locale];
  const [favorites, setFavorites] = useFavorites();
  const [previewText, setPreviewText] = useState("بسم الله الرحمن الرحيم");
  const [fontSize, setFontSize] = useState(48);
  const { data: allFonts = [], isLoading, isError } = useQuery<Font[]>({
    queryKey: ["/api/fonts"],
    enabled: favorites.size > 0,
  });
  const fonts = useMemo(() => allFonts.filter((font) => favorites.has(font.id)), [allFonts, favorites]);

  return (
    <div className="min-h-screen bg-background flex flex-col" dir={locale === "ar" ? undefined : "ltr"}>
      <SEOHead title={`${text.title} | xfontat`} description={text.description} path={LANGUAGES[locale]} lang={locale} direction={locale === "ar" ? "rtl" : "ltr"} localized={false} />
      {locale === "ar"
        ? <Header previewText={previewText} onPreviewTextChange={setPreviewText} fontSize={fontSize} onFontSizeChange={setFontSize} />
        : <IntlHeader locale={locale} languages={LANGUAGES} previewText={previewText} onPreviewTextChange={setPreviewText} fontSize={fontSize} onFontSizeChange={setFontSize} />}
      <main className="flex-1 container mx-auto px-3 md:px-4 py-6 md:py-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">{text.title}</h1>
        <p className="text-sm md:text-base text-muted-foreground mb-6">{text.stored}</p>
        {isLoading ? (
          <p className="py-16 text-center text-muted-foreground">{text.loading}</p>
        ) : isError ? (
          <p className="py-16 text-center text-muted-foreground">{text.error}</p>
        ) : fonts.length === 0 ? (
          <div className="py-16 text-center">
            <Heart className="mx-auto mb-4 h-8 w-8 text-muted-foreground" aria-hidden="true" />
            <p className="mb-6 text-muted-foreground">{text.empty}</p>
            <Button asChild><Link href={locale === "ar" ? "/" : `/${locale}`}>{text.browse}</Link></Button>
          </div>
        ) : (
          <FontGrid>
            {fonts.map((font) => (
              <FontListItem
                key={font.id}
                {...font}
                locale={locale}
                categoryLabel={categoryLabelFor(font.category, locale)}
                previewText={previewText}
                fontSize={fontSize}
                isFavorite
                onToggleFavorite={() => setFavorites((previous) => new Set(Array.from(previous).filter((id) => id !== font.id)))}
              />
            ))}
          </FontGrid>
        )}
      </main>
      {locale === "ar" ? <Footer /> : <IntlFooter locale={locale} />}
    </div>
  );
}
