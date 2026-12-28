import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Heart } from "lucide-react";
import type { Font } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { FontGrid } from "@/components/FontGrid";
import { FontListItem } from "@/components/FontListItem";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SEOHead } from "@/components/SEOHead";
import { useFavorites } from "@/hooks/use-favorites";

export default function Favorites() {
  const [favorites, setFavorites] = useFavorites();
  const [previewText, setPreviewText] = useState("بسم الله الرحمن الرحيم");
  const [fontSize, setFontSize] = useState(48);
  const { data: allFonts = [], isLoading, isError } = useQuery<Font[]>({
    queryKey: ["/api/fonts"],
    enabled: favorites.size > 0,
  });
  const fonts = useMemo(() => allFonts.filter((font) => favorites.has(font.id)), [allFonts, favorites]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead title="خطوطي المفضلة | xfontat" description="الخطوط التي حفظتها على هذا الجهاز." path="/favorites" localized={false} />
      <Header previewText={previewText} onPreviewTextChange={setPreviewText} fontSize={fontSize} onFontSizeChange={setFontSize} />
      <main className="flex-1 container mx-auto px-3 md:px-4 py-6 md:py-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">خطوطي المفضلة</h1>
        <p className="text-sm md:text-base text-muted-foreground mb-6">تُحفظ القائمة في هذا المتصفح فقط.</p>
        {isLoading ? (
          <p className="py-16 text-center text-muted-foreground">جارٍ تحميل الخطوط...</p>
        ) : isError ? (
          <p className="py-16 text-center text-muted-foreground">تعذّر تحميل الخطوط. حدّث الصفحة للمحاولة مرة أخرى.</p>
        ) : fonts.length === 0 ? (
          <div className="py-16 text-center">
            <Heart className="mx-auto mb-4 h-8 w-8 text-muted-foreground" aria-hidden="true" />
            <p className="mb-6 text-muted-foreground">لم تحفظ أي خط بعد. اضغط على القلب بجانب أي خط ليظهر هنا.</p>
            <Button asChild><Link href="/">تصفّح الخطوط</Link></Button>
          </div>
        ) : (
          <FontGrid>
            {fonts.map((font) => (
              <FontListItem
                key={font.id}
                {...font}
                previewText={previewText}
                fontSize={fontSize}
                isFavorite
                onToggleFavorite={() => setFavorites((previous) => new Set(Array.from(previous).filter((id) => id !== font.id)))}
              />
            ))}
          </FontGrid>
        )}
      </main>
      <Footer />
    </div>
  );
}
