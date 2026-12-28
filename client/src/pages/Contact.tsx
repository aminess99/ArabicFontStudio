import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";
import { createWebPageSchema, SITE_ORIGIN } from "@/lib/schemas";
import { Mail } from "lucide-react";
import { Link } from "wouter";
import { CONTACT_EMAIL, ContactForm, contactLabels } from "@/components/ContactForm";

export default function Contact() {
  const schema = createWebPageSchema({
    name: "اتصل بنا - xfontat",
    description: "تواصل مع فريق xfontat. نحن هنا للإجابة على أسئلتك ومساعدتك في كل ما يتعلق بالخطوط العربية.",
    url: `${SITE_ORIGIN}/contact`
  });

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead 
        title="اتصل بنا | xfontat — دعم مكتبة الخطوط العربية والمساعدة"
        description="تواصل مع فريق xfontat للحصول على دعم مكتبة الخطوط العربية، إرسال الاقتراحات، والإبلاغ عن مشكلات التحميل أو الاستخدام وسنساعدك سريعاً."
        path="/contact"
        schema={schema}
      />
      <Header />

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center">اتصل بنا</h1>
          
          <p className="mb-8 text-center text-lg text-muted-foreground">
            راسلنا بشأن خطأ في معلومات خط، أو ملف لا يعمل، أو اقتراح للموقع. اذكر اسم الخط أو رابط صفحته لنصل إليه بسرعة.
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mb-8 flex items-center justify-center gap-3 rounded-lg border p-6 hover:bg-muted" data-testid="link-contact-email">
            <Mail className="h-6 w-6 text-primary" />
            <span className="font-semibold" dir="ltr">{CONTACT_EMAIL}</span>
          </a>
          <ContactForm labels={contactLabels.ar} />
          <p className="mt-6 text-center text-sm text-muted-foreground">
            صاحب حقوق خط معروض هنا؟ <Link href="/copyright" className="underline underline-offset-4">استخدم صفحة الإبلاغ عن حقوق الملكية</Link>.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
