import { lazy, Suspense, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { initClarity, initGA } from "./lib/analytics";
import { useAnalytics } from "./hooks/use-analytics";
// Each page is its own chunk so visitors only download the page they open.
const Home = lazy(() => import("@/pages/Home"));
const DesignFonts = lazy(() => import("@/pages/DesignFonts"));
const CategoryFonts = lazy(() => import("@/pages/CategoryFonts"));
const FontDetails = lazy(() => import("@/pages/FontDetails"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const About = lazy(() => import("@/pages/About"));
const Contact = lazy(() => import("@/pages/Contact"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const Terms = lazy(() => import("@/pages/Terms"));
const Copyright = lazy(() => import("@/pages/Copyright"));
const NotFound = lazy(() => import("@/pages/not-found"));
const Favorites = lazy(() => import("@/pages/Favorites"));
const FontCollection = lazy(() => import("@/pages/FontCollection"));
const Zakhrafa = lazy(() => import("@/pages/Zakhrafa"));
// Its own component, so the text box starts afresh when moving between the two.
const CopyFonts = lazy(() => import("@/pages/Zakhrafa").then((m) => ({ default: m.CopyFonts })));
const ArabicTextToImage = lazy(() => import("@/pages/ArabicTextToImage"));
const PhotoText = lazy(() => import("@/pages/PhotoText"));
const RamadanPhrases = lazy(() => import("@/pages/RamadanPhrases"));
const GreetingCards = lazy(() => import("@/pages/GreetingCards"));
const ArabicKeyboard = lazy(() => import("@/pages/ArabicKeyboard"));
const TattooFonts = lazy(() => import("@/pages/TattooFonts"));
const FontFamilyPage = lazy(() => import("@/pages/FontFamilyPage"));
const FontAlternativePage = lazy(() => import("@/pages/FontAlternativePage"));
const CaptionsPage = lazy(() => import("@/pages/CaptionsPage"));
const ArNamesPage = lazy(() => import("@/pages/ArabicNamePages").then((m) => ({ default: m.ArNamesPage })));
const ArPhrasesPage = lazy(() => import("@/pages/ArabicNamePages").then((m) => ({ default: m.ArPhrasesPage })));
const PurpleLogoPreview = lazy(() =>
  import("@/pages/AIStudioPreview").then((m) => ({ default: m.PurpleLogoPreview })),
);

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Router() {
  useAnalytics();
  const previewPath =
    typeof window !== "undefined" ? window.location.pathname : "";

  if (import.meta.env.DEV) {
    if (previewPath === "/__preview/logo-maker") {
      return (
        <Suspense fallback={null}>
          <ScrollToTop />
          <PurpleLogoPreview />
        </Suspense>
      );
    }
  }

  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen bg-background" aria-label="Loading page" />}>
      <Switch>
        <Route path="/keyboard" component={ArabicKeyboard} />
        <Route path="/tahweel-khat-ruqaa" component={ArabicTextToImage} />
        <Route path="/family/:slug" component={FontFamilyPage} />
        <Route path="/alternative/:slug" component={FontAlternativePage} />
        <Route path="/alternatives" component={FontAlternativePage} />
        <Route path="/captions" component={CaptionsPage} />
        <Route path="/captions/:slug" component={CaptionsPage} />
        <Route path="/asmaa" component={ArNamesPage} />
        <Route path="/asmaa/:slug" component={ArNamesPage} />
        <Route path="/ibarat" component={ArPhrasesPage} />
        <Route path="/ibarat/:slug" component={ArPhrasesPage} />
        <Route path="/khotot-tattoo" component={TattooFonts} />
        <Route path="/" component={Home} />
        <Route path="/zakhrafa" component={Zakhrafa} />
        <Route path="/khotot-lil-naskh" component={CopyFonts} />
        <Route path="/arabic-text-to-image" component={ArabicTextToImage} />
        <Route path="/kitaba-ala-alsowar" component={PhotoText} />
        <Route path="/makhtotat-ramadan" component={RamadanPhrases} />
        <Route path="/favorites" component={Favorites} />
        <Route path="/tahnia" component={GreetingCards} />
        <Route path="/tahnia/:slug" component={GreetingCards} />
        <Route path="/design-fonts" component={DesignFonts} />
        <Route path="/font/:slug" component={FontDetails} />
        <Route path="/fonts/:category" component={CategoryFonts} />
        <Route path="/collection/:slug" component={FontCollection} />
        <Route path="/blog/:slug" component={BlogPost} />
        <Route path="/blog" component={Blog} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        <Route path="/copyright" component={Copyright} />
        <Route component={NotFound} />
      </Switch>
      </Suspense>
    </>
  );
}

export default function App() {
  useEffect(() => {
    if (import.meta.env.VITE_GA_MEASUREMENT_ID) {
      initGA();
    }
    initClarity();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
