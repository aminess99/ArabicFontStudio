import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export const CONTACT_EMAIL = "info@xfontat.com";

export type ContactFormLabels = {
  heading: string;
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  subject: string;
  subjectPlaceholder: string;
  message: string;
  messagePlaceholder: string;
  send: string;
  hint: string;
  opened: string;
};

const fieldClass = "w-full rounded-lg border bg-background px-4 py-2";

// Opens the visitor's own mail app with the message filled in, so nothing is
// stored on the site and the reply address is always real.
export function ContactForm({ labels, defaultSubject = "", defaultMessage = "" }: {
  labels: ContactFormLabels;
  defaultSubject?: string;
  defaultMessage?: string;
}) {
  const [opened, setOpened] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) || "").trim();
    const body = `${value("message")}\n\n${value("name")}\n${value("email")}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(value("subject"))}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border bg-muted/30 p-6 sm:p-8" data-testid="form-contact">
      <h2 className="text-2xl font-semibold">{labels.heading}</h2>
      <div>
        <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">{labels.name}</label>
        <input id="contact-name" name="name" type="text" required autoComplete="name" className={fieldClass} placeholder={labels.namePlaceholder} data-testid="input-name" />
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">{labels.email}</label>
        <input id="contact-email" name="email" type="email" required autoComplete="email" className={fieldClass} placeholder={labels.emailPlaceholder} data-testid="input-email" />
      </div>
      <div>
        <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium">{labels.subject}</label>
        <input id="contact-subject" name="subject" type="text" required defaultValue={defaultSubject} className={fieldClass} placeholder={labels.subjectPlaceholder} data-testid="input-subject" />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">{labels.message}</label>
        <textarea id="contact-message" name="message" required defaultValue={defaultMessage} className={`${fieldClass} min-h-40`} placeholder={labels.messagePlaceholder} data-testid="input-message" />
      </div>
      <Button type="submit" className="w-full" size="lg" data-testid="button-send">
        <Send className="me-2 h-4 w-4" />
        {labels.send}
      </Button>
      <p className="text-center text-sm text-muted-foreground" role="status">{opened ? labels.opened : labels.hint}</p>
    </form>
  );
}

export const contactLabels: Record<"ar" | "en" | "fr", ContactFormLabels> = {
  ar: {
    heading: "أرسل لنا رسالة", name: "الاسم", namePlaceholder: "أدخل اسمك", email: "البريد الإلكتروني", emailPlaceholder: "أدخل بريدك الإلكتروني",
    subject: "الموضوع", subjectPlaceholder: "موضوع الرسالة", message: "الرسالة", messagePlaceholder: "اكتب رسالتك هنا...", send: "متابعة في تطبيق البريد",
    hint: "يفتح الزر تطبيق البريد لديك والرسالة جاهزة، ثم تضغط إرسال.",
    opened: `إذا لم يفتح تطبيق البريد، فأرسل رسالتك مباشرة إلى ${CONTACT_EMAIL}.`,
  },
  en: {
    heading: "Send us a message", name: "Name", namePlaceholder: "Enter your name", email: "Email address", emailPlaceholder: "Enter your email address",
    subject: "Subject", subjectPlaceholder: "Message subject", message: "Message", messagePlaceholder: "Write your message here…", send: "Continue in your email app",
    hint: "The button opens your email app with the message ready to send.",
    opened: `If your email app did not open, write to ${CONTACT_EMAIL}.`,
  },
  fr: {
    heading: "Envoyez-nous un message", name: "Nom", namePlaceholder: "Saisissez votre nom", email: "Adresse e-mail", emailPlaceholder: "Saisissez votre adresse e-mail",
    subject: "Objet", subjectPlaceholder: "Objet du message", message: "Message", messagePlaceholder: "Écrivez votre message ici…", send: "Continuer dans votre messagerie",
    hint: "Le bouton ouvre votre messagerie avec le message prêt à envoyer.",
    opened: `Si votre messagerie ne s’est pas ouverte, écrivez à ${CONTACT_EMAIL}.`,
  },
};
