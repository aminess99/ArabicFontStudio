import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";
import { StaticSections } from "@/components/StaticSections";
import { Link } from "wouter";
import { arabicAbout as page } from "@/lib/arabicStaticPages";
import { createWebPageSchema, SITE_ORIGIN } from "@/lib/schemas";

export default function About() {
  const schema = createWebPageSchema({ name: page.title, description: page.description, url: `${SITE_ORIGIN}/about` });

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead title={page.title} description={page.description} path="/about" schema={schema} />
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-8 text-4xl font-bold">{page.heading}</h1>
          <StaticSections sections={page.sections} />
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="underline underline-offset-4">اتصل بنا</Link>
            <Link href="/copyright" className="underline underline-offset-4">الإبلاغ عن حقوق الملكية</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
