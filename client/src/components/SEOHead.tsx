import { useEffect } from "react";
import { fitTitle } from "@/lib/fitTitle";

interface SEOHeadProps {
  title: string;
  description: string;
  path: string;
  schema?: object;
  lang?: string;
  direction?: "ltr" | "rtl";
  alternates?: { lang: string; href: string }[];
  // Defaults to path; set when another page holds the same content.
  canonicalPath?: string;
  // The site is Arabic only since 31 December 2026, and hreflang links need a
  // second language, so the translations a page names here are not published.
  localized?: boolean;
  exactAlternates?: { lang: string; href: string }[];
}

export function SEOHead({
  title,
  description,
  path,
  schema,
  lang = "ar",
  direction = "rtl",
  canonicalPath,
}: SEOHeadProps) {
  const baseUrl = "https://xfontat.com";
  const fullUrl = `${baseUrl}${canonicalPath || path}`;
  title = fitTitle(title);

  useEffect(() => {
    const root = document.documentElement;
    const previousLang = root.lang;
    const previousDirection = root.dir;
    root.lang = lang;
    root.dir = direction;
    document.title = title;

    const metaTags = [
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: fullUrl },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:url", content: fullUrl },
    ];

    metaTags.forEach(({ name, property, content }) => {
      const selector = name ? `meta[name="${name}"]` : `meta[property="${property}"]`;
      const meta = document.querySelector(selector);
      if (meta) {
        meta.setAttribute("content", content);
      }
    });

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute("href", fullUrl);
    }

    let script: HTMLScriptElement | undefined;
    if (schema) {
      const existingScript = document.querySelector('script[data-schema="page"]');
      if (existingScript) {
        existingScript.remove();
      }

      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-schema", "page");
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      script?.remove();
      root.lang = previousLang;
      root.dir = previousDirection;
    };
  }, [title, description, fullUrl, schema, lang, direction]);

  return null;
}
