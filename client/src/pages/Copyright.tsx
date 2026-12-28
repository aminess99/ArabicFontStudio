import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";
import { StaticSections } from "@/components/StaticSections";
import { ContactForm, contactLabels } from "@/components/ContactForm";
import { arabicCopyright as page } from "@/lib/arabicStaticPages";
import { createWebPageSchema, SITE_ORIGIN } from "@/lib/schemas";

export default function Copyright() {
  const schema = createWebPageSchema({ name: page.title, description: page.description, url: `${SITE_ORIGIN}/copyright` });
  // Font pages link here with ?font=<slug> so the report names the right page.
  const slug = new URLSearchParams(window.location.search).get("font")?.replace(/[^\w\u0600-\u06FF-]/g, "") || "";
  const fontUrl = slug ? `${SITE_ORIGIN}/font/${slug}` : "";
  const message = `رابط صفحة الخط: ${fontUrl}\nما يثبت الملكية: \nالمطلوب (إزالة أو تصحيح): \n\nأقر بأن هذه المعلومات صحيحة وأنني صاحب الحقوق أو مفوّض من صاحبها.`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead title={page.title} description={page.description} path="/copyright" schema={schema} />
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-8 text-4xl font-bold">{page.heading}</h1>
          <StaticSections sections={page.sections} />
          <div className="mt-10">
            <ContactForm
              labels={{ ...contactLabels.ar, heading: "أرسل البلاغ" }}
              defaultSubject={slug ? `حقوق ملكية: ${slug}` : "حقوق ملكية خط"}
              defaultMessage={message}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
