import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";
import { SITE_ORIGIN, createBreadcrumbSchema } from "@/lib/schemas";
import { toolFaqSchema, type ToolPageCopy } from "@/lib/toolPages";

// Frame shared by the Arabic tools: heading, the tool, then its guide and questions.
export function ArabicToolPage({ page, children }: { page: ToolPageCopy; children: ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: page.heading,
        url: `${SITE_ORIGIN}${page.path}`,
        description: page.description,
        applicationCategory: "DesignApplication",
        operatingSystem: "Web",
        inLanguage: "ar",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      toolFaqSchema(page),
      createBreadcrumbSchema([
        { name: "الرئيسية", url: `${SITE_ORIGIN}/` },
        { name: page.heading, url: `${SITE_ORIGIN}${page.path}` },
      ]),
    ],
  };
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead title={page.title} description={page.description} path={page.path} schema={schema} localized={false} />
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-10">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl md:text-4xl font-bold mb-3">{page.heading}</h1>
          <p className="text-muted-foreground leading-loose mb-6">{page.intro}</p>
          {children}
          <div className="mt-12 space-y-10">
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-semibold mb-3">{section.heading}</h2>
                <p className="text-muted-foreground leading-loose">{section.body}</p>
              </section>
            ))}
            <section>
              <h2 className="text-2xl font-semibold mb-4">أسئلة شائعة</h2>
              <div className="space-y-5">
                {page.faqs.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="font-semibold mb-1">{faq.question}</h3>
                    <p className="text-muted-foreground leading-loose">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
