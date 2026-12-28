import { useEffect, useRef, useState } from "react";
import { generateFontFamily, loadFont } from "@/lib/fontLoader";

// Loads a font file once its element comes near the screen.
export function useLazyFont<T extends HTMLElement>(name: string, fileUrl: string) {
  const ref = useRef<T>(null);
  const [loaded, setLoaded] = useState(false);
  const family = generateFontFamily(name);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let active = true;
    setLoaded(false);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      loadFont(family, fileUrl).finally(() => {
        if (active) setLoaded(true);
      });
    }, { rootMargin: "150px" });
    observer.observe(element);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [family, fileUrl]);

  return { ref, fontFamily: loaded ? family : "inherit" };
}
