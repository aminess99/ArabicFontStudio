export type SiteLocale = "en" | "fr";

export interface LocalizedCollection {
  title: string;
  description: string;
  useCases: string[];
}

export const localizedCollections: Record<SiteLocale, Record<string, LocalizedCollection>> = {
  en: {
    "khotot-lil-shiaarat": {
      title: "Arabic fonts for logos",
      description: "Preview Arabic font files for brand names and visual identities. Check the format and license of each file before use.",
      useCases: ["Logos", "Brand identities", "Business cards"],
    },
    "khotot-lil-tiktok": {
      title: "Arabic fonts for social media",
      description: "Browse Arabic font files for short-form video and social graphics. Preview the text at its intended size.",
      useCases: ["Short videos", "Social posts", "Stories"],
    },
    "khotot-muzakhrafa": {
      title: "Decorative Arabic fonts",
      description: "Compare decorative Arabic font files for headings and visual compositions. Test readability in the final layout.",
      useCases: ["Invitations", "Certificates", "Decorative headings"],
    },
    "khotot-lil-kotob": {
      title: "Arabic fonts for books and print",
      description: "Browse Arabic font files for books and printed material. Test a sample passage and check diacritic support.",
      useCases: ["Books", "Magazines", "Reports"],
    },
    "khotot-lil-photoshop": {
      title: "Arabic fonts for design software",
      description: "Explore Arabic font files grouped for design workflows. Check each format and test compatibility in your software version.",
      useCases: ["Image editing", "Design layouts", "Posters"],
    },
    "khotot-lil-youtubiyeen": {
      title: "Arabic fonts for video creators",
      description: "Preview Arabic font files for video titles and thumbnails. Check readability at the size viewers will see.",
      useCases: ["Video titles", "Thumbnails", "Channel graphics"],
    },
    "khotot-lil-dawaat": {
      title: "Arabic fonts for invitations",
      description: "Browse Arabic font files for invitations and event graphics. Test names and dates in the final layout.",
      useCases: ["Wedding invitations", "Event cards", "Greetings"],
    },
    "khotot-bidoon-hoqooq": {
      title: "Arabic font files available to download",
      description: "Browse downloadable Arabic font files. Download availability does not determine usage rights; review each file’s license.",
      useCases: ["Personal projects", "Print", "Web and apps"],
    },
    "khotot-atfal": {
      title: "Arabic fonts for kids",
      description: "Playful, rounded Arabic fonts that children read easily, for kids' books, worksheets, stories, birthday cards and children's channels.",
      useCases: ["Kids' books", "Worksheets", "Birthday cards"],
    },
    "khotot-inshot": {
      title: "Arabic fonts for InShot",
      description: "Arabic fonts that work in InShot video captions. Download a font file, add it in InShot's text tool, then type your Arabic text.",
      useCases: ["Video captions", "Reels and Shorts", "Stories"],
    },
    "khotot-android": {
      title: "Arabic fonts for Android",
      description: "Arabic fonts for Android phones in TTF: Droid fonts and open-licence fonts such as Noto Sans Arabic, Cairo and Tajawal, with notes on using them in apps.",
      useCases: ["Mobile apps", "Video titles", "Social graphics"],
    },
    "khotot-iphone": {
      title: "Arabic fonts for iPhone",
      description: "Free Arabic fonts close to the iPhone look: open-licence alternatives to SF Arabic, with notes on what iOS lets you change.",
      useCases: ["iPhone-style designs", "App interfaces", "Video titles"],
    },
    "khotot-droid": {
      title: "Droid Arabic fonts",
      description: "Download the Droid Arabic fonts that shipped with Android: Droid Arabic Kufi, Droid Naskh and Droid Sans Arabic, in TTF with a live preview.",
      useCases: ["Android-style designs", "Clear Arabic text", "Simple headings"],
    },
    "khotot-arqam": {
      title: "Arabic fonts with Arabic numerals",
      description: "Arabic fonts that support both Eastern Arabic numerals (١٢٣) and Western numerals (123) in TTF, for prices, dates, certificates and designs.",
      useCases: ["Prices and invoices", "Dates and calendars", "Certificates"],
    },
    "khotot-dima": {
      title: "Dima Arabic fonts",
      description: "Download the Dima Arabic font collection: over 30 fonts in Naskh, Thuluth, Nastaliq and display styles, with a live preview before download.",
      useCases: ["Headings", "Designs", "Invitations"],
    },
    "khotot-capcut": {
      title: "Arabic fonts for CapCut",
      description: "Arabic fonts for CapCut titles and captions. Download a font file, import it in CapCut's text settings, then type your Arabic text.",
      useCases: ["Video titles", "Captions", "TikTok edits"],
    },
  },
  fr: {
    "khotot-lil-shiaarat": {
      title: "Polices arabes pour logos",
      description: "Prévisualisez des fichiers de polices arabes pour les noms de marque et les identités visuelles. Vérifiez le format et la licence de chaque fichier.",
      useCases: ["Logos", "Identités visuelles", "Cartes de visite"],
    },
    "khotot-lil-tiktok": {
      title: "Polices arabes pour les réseaux sociaux",
      description: "Parcourez des fichiers de polices arabes pour les vidéos courtes et les visuels sociaux. Prévisualisez le texte à sa taille prévue.",
      useCases: ["Vidéos courtes", "Publications", "Stories"],
    },
    "khotot-muzakhrafa": {
      title: "Polices arabes décoratives",
      description: "Comparez des fichiers de polices arabes décoratives pour les titres et compositions visuelles. Testez la lisibilité dans la mise en page finale.",
      useCases: ["Invitations", "Certificats", "Titres décoratifs"],
    },
    "khotot-lil-kotob": {
      title: "Polices arabes pour livres et imprimés",
      description: "Parcourez des fichiers de polices arabes pour les livres et imprimés. Testez un extrait et vérifiez la prise en charge des signes diacritiques.",
      useCases: ["Livres", "Revues", "Rapports"],
    },
    "khotot-lil-photoshop": {
      title: "Polices arabes pour logiciels de design",
      description: "Explorez des fichiers de polices arabes regroupés pour le design. Vérifiez le format et testez la compatibilité avec votre version logicielle.",
      useCases: ["Retouche d’image", "Mises en page", "Affiches"],
    },
    "khotot-lil-youtubiyeen": {
      title: "Polices arabes pour créateurs vidéo",
      description: "Prévisualisez des fichiers de polices arabes pour les titres vidéo et miniatures. Vérifiez la lisibilité à la taille d’affichage prévue.",
      useCases: ["Titres vidéo", "Miniatures", "Visuels de chaîne"],
    },
    "khotot-lil-dawaat": {
      title: "Polices arabes pour invitations",
      description: "Parcourez des fichiers de polices arabes pour les invitations et visuels d’événements. Testez les noms et dates dans la mise en page finale.",
      useCases: ["Invitations de mariage", "Cartes d’événement", "Messages de vœux"],
    },
    "khotot-bidoon-hoqooq": {
      title: "Fichiers de polices arabes à télécharger",
      description: "Parcourez des fichiers de polices arabes téléchargeables. La disponibilité au téléchargement ne définit pas les droits d’usage : vérifiez chaque licence.",
      useCases: ["Projets personnels", "Impression", "Web et applications"],
    },
    "khotot-atfal": {
      title: "Polices arabes pour enfants",
      description: "Des polices arabes ludiques et arrondies, faciles à lire pour les enfants : livres jeunesse, fiches d'exercices, contes et cartes d'anniversaire.",
      useCases: ["Livres jeunesse", "Fiches d'exercices", "Cartes d'anniversaire"],
    },
    "khotot-inshot": {
      title: "Polices arabes pour InShot",
      description: "Des polices arabes pour les textes de vos vidéos InShot. Téléchargez un fichier, ajoutez-le dans l'outil texte d'InShot, puis écrivez en arabe.",
      useCases: ["Sous-titres vidéo", "Reels et Shorts", "Stories"],
    },
    "khotot-android": {
      title: "Polices arabes pour Android",
      description: "Des polices arabes pour téléphones Android en TTF : Droid, Noto Sans Arabic, Cairo et Tajawal, avec des conseils d'utilisation dans les apps.",
      useCases: ["Applications mobiles", "Titres vidéo", "Visuels réseaux sociaux"],
    },
    "khotot-iphone": {
      title: "Polices arabes pour iPhone",
      description: "Des polices arabes gratuites proches de l'aspect de l'iPhone : alternatives libres à SF Arabic, avec ce qu'iOS permet ou non de changer.",
      useCases: ["Designs façon iPhone", "Interfaces d'applications", "Titres vidéo"],
    },
    "khotot-droid": {
      title: "Polices arabes Droid",
      description: "Téléchargez les polices arabes Droid livrées avec Android : Droid Arabic Kufi, Droid Naskh et Droid Sans Arabic, en TTF avec aperçu en direct.",
      useCases: ["Designs façon Android", "Texte arabe lisible", "Titres simples"],
    },
    "khotot-arqam": {
      title: "Polices arabes avec chiffres arabes",
      description: "Des polices arabes qui gèrent à la fois les chiffres arabes orientaux (١٢٣) et occidentaux (123), en TTF, pour prix, dates, certificats et créations.",
      useCases: ["Prix et factures", "Dates et calendriers", "Certificats"],
    },
    "khotot-dima": {
      title: "Polices arabes Dima",
      description: "Téléchargez la collection de polices arabes Dima : plus de 30 polices en naskh, thuluth, nastaliq et styles d'affichage, avec aperçu en direct.",
      useCases: ["Titres", "Créations", "Invitations"],
    },
    "khotot-capcut": {
      title: "Polices arabes pour CapCut",
      description: "Des polices arabes pour les titres et sous-titres CapCut. Téléchargez un fichier, importez-le dans les réglages de texte, puis écrivez en arabe.",
      useCases: ["Titres vidéo", "Sous-titres", "Montages TikTok"],
    },
  },
};

export type LocalizedStaticSection = {
  heading: string;
  paragraphs?: string[];
  body?: string[];
  items?: string[];
};

type LocalizedStaticPage = {
  title: string;
  description: string;
  sections: LocalizedStaticSection[];
};

export const localizedStaticPages: Record<SiteLocale, {
  about: LocalizedStaticPage;
  contact: { title: string; description: string; heading: string; intro: string; form: string[] };
  privacy: LocalizedStaticPage;
  terms: LocalizedStaticPage;
  copyright: LocalizedStaticPage;
}> = {
  en: {
    about: {
      title: "About xfontat",
      description: "Learn about xfontat, a directory for browsing and previewing Arabic font files and checking available file details.",
      sections: [
        { heading: "Welcome to xfontat", paragraphs: ["xfontat is a directory for browsing and previewing Arabic fonts. File formats and usage terms vary, so review the details and license for each file.", "Our aim is to make it easier to explore Arabic typefaces and preview them with different text before downloading."] },
        { heading: "Our mission", paragraphs: ["We organize the listed font files and provide previews that help designers, developers, and writers test text before downloading.", "We aim to improve the available font information and make source, format, and license details easier to find when available."] },
        { heading: "Using the directory", paragraphs: ["The category pages describe the digital files listed in the directory; they are not a substitute for specialist historical references.", "When historical information or attribution is added, it should include a source readers can verify."] },
        { heading: "Arabic font styles in the directory", paragraphs: ["The directory groups digital font files under these category labels. The labels are for browsing and do not establish historical origins or classifications."], items: ["Thuluth — a decorative style often used for artwork and headings; test it where details remain legible.", "Diwani — a flowing decorative style that can be tested for invitations, certificates, and headings.", "Ruqah — a compact style to test in handwriting-like uses and short headings; digital legibility depends on the font and size.", "Kufi — a category containing varied styles, including geometric forms for logos and visual work.", "Naskh — commonly encountered in reading and print; test each font and size against the actual content.", "Design fonts — visual styles to explore for advertising, posts, and design projects.", "Expressive fonts — decorative styles to test in headings, posters, and visual design.", "Photoshop fonts — files to test in design software that supports their formats; Arabic support varies by program and version.", "Nastaliq — a style associated with Persian and Urdu calligraphy and used in some literary and decorative contexts."] },
        { heading: "Arabic typography in modern digital design", paragraphs: ["Digital publishing makes Arabic fonts available in files that can be used on compatible devices and software, alongside traditional writing and printing methods.", "Arabic digital design requires attention to text direction, connected letter shaping, and diacritics. Test fonts on the operating systems and browsers you target, and review each file’s details before use.", "For Arabic interfaces, set the correct HTML direction and test text, sizes, and spacing across devices. No single spacing value works for every font and screen."] },
        { heading: "What xfontat offers", paragraphs: ["Features available on the website include:"], items: ["Free downloads for files marked as available; check each font’s license before use or redistribution.", "Interactive previews so you can enter text and see how it looks before downloading.", "Categories for exploring the font files listed in the directory.", "Articles about Arabic fonts and their use in design.", "An Arabic-first interface with right-to-left layout support.", "File, format, and license details when available."] },
        { heading: "How we handle licences", paragraphs: ["We only name a licence when it is documented at the source or written inside the font file itself. When we find none, the page says the licence has not been verified.", "Being able to download a file does not mean every use is allowed. Check the licence or ask the designer before commercial work.", "If you own the rights to a font listed here, the copyright page explains how to have it corrected or removed."] },
        { heading: "How the site is funded", paragraphs: ["Browsing, downloads and tools are free. Google ads on the pages cover the running costs. xfontat is an independent website."] },
      ],
    },
    contact: {
      title: "Contact xfontat",
      description: "Contact xfontat about the Arabic font directory, file information, or website issues.",
      heading: "Get in touch",
      intro: "For font usage rights, include the font name and its source page.",
      form: ["Send us a message", "Name", "Enter your name", "Email address", "Enter your email address", "Subject", "Message subject", "Message", "Write your message here…", "Send message", "We’ll reply as soon as possible. Thank you for contacting us!"],
    },
    copyright: {
      title: "Report a copyright issue",
      description: "If you designed a font listed on xfontat or own its rights, this is how to ask for a correction or removal.",
      sections: [
        { heading: "Who this page is for", paragraphs: ["Type designers, foundries and their representatives. The fonts listed here belong to their owners. If yours is published without your permission, tell us and we will review it."] },
        { heading: "What to include", items: ["The font name and the link to its xfontat page.", "Your name or the organisation you represent, and an email address we can reply to.", "Proof that the font is yours, such as its page on your website or shop.", "What you are asking for: removal, a corrected licence or designer name, or a link to your website.", "A statement that the information is accurate and that you own the rights or act for the owner."] },
        { heading: "What happens next", paragraphs: ["We compare your request with the details inside the font file and may ask for clarification. If the font is published without the right to do so, we remove the file and its page. If you asked for a correction, we update the details."] },
        { heading: "Where to write", paragraphs: ["Send your request to info@xfontat.com."] },
      ],
    },
    privacy: {
      title: "Privacy policy",
      description: "How xfontat handles your information: what is collected, cookies, Google ads and how to turn off personalized ads.",
      sections: [
        { heading: "Introduction", body: ["Last updated: December 2026.", "We respect your privacy and are committed to protecting your personal data. This policy explains how we collect, use, and protect information when you use our website."] },
        { heading: "Information we collect", body: ["We may collect the following types of information:"], items: ["Browsing information, including IP address, browser type, and pages you visit.", "Usage information, such as the fonts you browse and download.", "Cookies used to improve the user experience."] },
        { heading: "How we use your information", body: ["We use the information we collect for the following purposes:"], items: ["Improve our services and user experience.", "Analyze patterns in how the website is used.", "Save your preferences, such as dark or light mode.", "Provide content tailored to your interests."] },
        { heading: "Cookies", body: ["We use cookies to improve your experience on the website. You can manage cookie preferences in your browser settings. Disabling cookies may affect some website functions."] },
        { heading: "Advertising", body: ["This site shows ads from Google AdSense. Google and other third-party vendors use cookies to serve ads based on your earlier visits to this site or to other websites.", "Google’s advertising cookies let it and its partners show ads based on your visits to this site and other sites on the Internet. You can turn off personalized ads at https://adssettings.google.com, and read how Google uses data at https://policies.google.com/technologies/partner-sites."] },
        { heading: "Data protection", body: ["We take appropriate security measures to protect information from unauthorized access, alteration, disclosure, or destruction. However, no method of online transmission or electronic storage is 100% secure."] },
        { heading: "Information sharing", body: ["We do not sell or rent personal information. Advertising vendors collect data through their own cookies, as described under Advertising. Aggregated and non-identifying information may be shared for analytics."] },
        { heading: "Your rights", body: ["You have the following rights regarding your data:"], items: ["The right to access your personal data.", "The right to correct inaccurate data.", "The right to request deletion of your data.", "The right to object to processing of your data."] },
        { heading: "Changes to this policy", body: ["We may update this privacy policy from time to time. Any changes will be posted on this page with a new last-updated date."] },
        { heading: "Contact", body: ["For questions about this privacy policy, contact info@xfontat.com."] },
      ],
    },
    terms: {
      title: "Terms of use",
      description: "Review the terms for using xfontat and the separate license conditions that apply to font files.",
      sections: [
        { heading: "Acceptance of terms", body: ["Last updated: November 2025.", "By using xfontat, you agree to comply with these terms and conditions. If you do not agree, please do not use the website."] },
        { heading: "Use of fonts", body: ["Fonts on this website are provided for use under the following conditions:"], items: ["You may download fonts for free; commercial use is subject to the license for each individual font.", "You may not resell fonts or distribute them as separate font files.", "You may embed fonts in your projects and products.", "Please respect the intellectual property rights of the original designers."] },
        { heading: "Intellectual property rights", body: ["All fonts available on the website belong to their respective owners and designers. We provide these fonts as a service to the community and respect the intellectual property rights of all creators."] },
        { heading: "Restrictions on use", body: ["You are prohibited from:"], items: ["Using the website in a way that violates local or international laws.", "Attempting unauthorized access to the website’s systems.", "Publishing harmful or abusive content through the website.", "Using automated software to collect website data without permission.", "Infringing the intellectual property rights of any party."] },
        { heading: "Disclaimer", body: ["The fonts and services are provided “as is” without warranties of any kind. We do not guarantee that fonts will be error-free or that the website will operate without interruption. Your use of the website and fonts is at your own risk."] },
        { heading: "Limitation of liability", body: ["We are not liable for direct, indirect, incidental, special, or consequential damages resulting from the use of, or inability to use, the website or fonts."] },
        { heading: "Changes", body: ["We reserve the right to modify these terms at any time. Changes will be posted on this page with a new last-updated date. Continued use of the website after changes means you accept them."] },
        { heading: "Governing law", body: ["These terms are governed by and interpreted in accordance with applicable laws, without regard to conflict-of-law provisions."] },
        { heading: "Contact", body: ["For questions about these terms, contact info@xfontat.com."] },
      ],
    },
  },
  fr: {
    about: {
      title: "À propos de xfontat",
      description: "Découvrez xfontat, un répertoire pour parcourir et prévisualiser des fichiers de polices arabes.",
      sections: [
        { heading: "Bienvenue sur xfontat", paragraphs: ["xfontat est un répertoire permettant de parcourir et de prévisualiser des polices arabes. Les formats et conditions d’utilisation varient : consultez les détails et la licence de chaque fichier.", "Notre objectif est de faciliter l’exploration des polices arabes et leur prévisualisation avec différents textes avant téléchargement."] },
        { heading: "Notre mission", paragraphs: ["Nous organisons les fichiers présentés et proposons des aperçus pour aider les designers, développeurs et rédacteurs à tester leur texte avant le téléchargement.", "Nous souhaitons améliorer les informations disponibles et faciliter l’accès aux sources, formats et licences lorsqu’ils sont connus."] },
        { heading: "Utiliser le répertoire", paragraphs: ["Les pages de catégories décrivent les fichiers numériques répertoriés ; elles ne remplacent pas des références historiques spécialisées.", "Toute information historique ou attribution ajoutée devrait citer une source vérifiable par les lecteurs."] },
        { heading: "Styles de polices arabes du répertoire", paragraphs: ["Le répertoire regroupe les fichiers sous les catégories suivantes. Ces intitulés facilitent la navigation et ne constituent pas une classification historique."], items: ["Thuluth — style décoratif souvent utilisé pour des œuvres et des titres ; testez-le à une taille où les détails restent lisibles.", "Diwani — style ornemental fluide à tester pour des invitations, certificats et titres.", "Ruqah — style compact à tester pour des usages manuscrits et des titres courts ; la lisibilité numérique dépend de la police et de sa taille.", "Kufi — catégorie qui réunit divers styles, notamment des formes géométriques pour les logos et les visuels.", "Naskh — rencontré dans la lecture et l’imprimé ; testez chaque police et taille avec le contenu réel.", "Polices de design — styles visuels à explorer pour la publicité, les publications et les projets graphiques.", "Polices expressives — styles décoratifs à tester pour les titres, affiches et créations visuelles.", "Polices pour Photoshop — fichiers à tester dans les logiciels compatibles avec leur format ; la prise en charge de l’arabe varie selon le programme et sa version.", "Nastaliq — style associé à la calligraphie persane et ourdoue, utilisé dans certains contextes littéraires et décoratifs."] },
        { heading: "Typographie arabe dans le design numérique moderne", paragraphs: ["La publication numérique permet d’utiliser des fichiers de polices arabes sur les appareils et logiciels compatibles, en complément des moyens traditionnels d’écriture et d’impression.", "Le design numérique arabe demande de prêter attention au sens d’écriture, à la liaison des lettres et aux signes diacritiques. Testez les polices sur les systèmes et navigateurs visés, et consultez les détails de chaque fichier avant usage.", "Pour une interface arabe, définissez le bon sens d’écriture HTML et testez le texte, les tailles et l’espacement sur différents appareils. Aucune valeur d’espacement ne convient à toutes les polices et à tous les écrans."] },
        { heading: "Ce que propose xfontat", paragraphs: ["Le site propose notamment :"], items: ["Téléchargement gratuit des fichiers indiqués comme disponibles ; vérifiez la licence de chaque police avant usage ou redistribution.", "Aperçus interactifs pour saisir votre texte et voir le rendu avant le téléchargement.", "Catégories pour explorer les fichiers répertoriés.", "Articles sur les polices arabes et leur utilisation en design.", "Une interface pensée pour l’arabe avec prise en charge du sens droite-gauche.", "Informations sur les fichiers, formats et licences lorsqu’elles sont disponibles."] },
        { heading: "Notre approche des licences", paragraphs: ["Nous n’indiquons une licence que si elle est documentée à la source ou inscrite dans le fichier de police. À défaut, la page précise que la licence n’a pas été vérifiée.", "Pouvoir télécharger un fichier ne signifie pas que tout usage est permis. Consultez la licence ou contactez le créateur avant un usage commercial.", "Si vous détenez les droits d’une police présentée ici, la page sur les droits d’auteur explique comment la faire corriger ou retirer."] },
        { heading: "Comment le site est financé", paragraphs: ["La consultation, les téléchargements et les outils sont gratuits. Les annonces Google affichées sur les pages couvrent les frais de fonctionnement. xfontat est un site indépendant."] },
      ],
    },
    contact: {
      title: "Contacter xfontat",
      description: "Contactez xfontat au sujet du répertoire de polices arabes, des informations sur les fichiers ou d’un problème du site.",
      heading: "Nous contacter",
      intro: "Pour une question de droits d’utilisation, indiquez le nom de la police et sa page source.",
      form: ["Envoyez-nous un message", "Nom", "Saisissez votre nom", "Adresse e-mail", "Saisissez votre adresse e-mail", "Objet", "Objet du message", "Message", "Rédigez votre message ici…", "Envoyer le message", "Nous vous répondrons dès que possible. Merci de nous avoir contactés !"],
    },
    copyright: {
      title: "Signaler une atteinte aux droits d’auteur",
      description: "Vous avez créé une police présentée sur xfontat ou en détenez les droits ? Voici comment demander une correction ou un retrait.",
      sections: [
        { heading: "À qui s’adresse cette page", paragraphs: ["Aux créateurs de caractères, aux fonderies et à leurs représentants. Les polices présentées ici appartiennent à leurs propriétaires. Si la vôtre est publiée sans votre autorisation, signalez-le et nous examinerons la demande."] },
        { heading: "Ce qu’il faut indiquer", items: ["Le nom de la police et le lien de sa page sur xfontat.", "Votre nom ou l’organisation que vous représentez, et une adresse e-mail pour vous répondre.", "Une preuve que la police vous appartient, par exemple sa page sur votre site ou votre boutique.", "Votre demande : retrait, correction de la licence ou du nom du créateur, ou ajout d’un lien vers votre site.", "Une déclaration attestant que les informations sont exactes et que vous détenez les droits ou agissez pour leur titulaire."] },
        { heading: "Et ensuite", paragraphs: ["Nous comparons votre demande aux informations contenues dans le fichier de police et pouvons demander des précisions. Si la police est publiée sans droit, nous retirons le fichier et sa page. S’il s’agit d’une correction, nous mettons les informations à jour."] },
        { heading: "Où écrire", paragraphs: ["Envoyez votre demande à info@xfontat.com."] },
      ],
    },
    privacy: {
      title: "Politique de confidentialité",
      description: "Comment xfontat traite vos informations : données collectées, cookies, annonces Google et désactivation des annonces personnalisées.",
      sections: [
        { heading: "Introduction", body: ["Dernière mise à jour : décembre 2026.", "Nous respectons votre vie privée et nous engageons à protéger vos données personnelles. Cette politique explique comment nous recueillons, utilisons et protégeons les informations lorsque vous utilisez notre site."] },
        { heading: "Informations recueillies", body: ["Nous pouvons recueillir les types d’informations suivants :"], items: ["Informations de navigation, notamment l’adresse IP, le type de navigateur et les pages consultées.", "Informations d’utilisation, telles que les polices consultées et téléchargées.", "Cookies utilisés pour améliorer l’expérience utilisateur."] },
        { heading: "Utilisation de vos informations", body: ["Nous utilisons les informations recueillies aux fins suivantes :"], items: ["Améliorer nos services et l’expérience utilisateur.", "Analyser les habitudes d’utilisation du site.", "Enregistrer vos préférences, par exemple le mode sombre ou clair.", "Proposer du contenu adapté à vos centres d’intérêt."] },
        { heading: "Cookies", body: ["Nous utilisons des cookies pour améliorer votre expérience sur le site. Vous pouvez gérer vos préférences dans les paramètres de votre navigateur. Leur désactivation peut affecter certaines fonctions."] },
        { heading: "Publicité", body: ["Ce site affiche des annonces Google AdSense. Google et d’autres fournisseurs tiers utilisent des cookies pour diffuser des annonces selon vos visites précédentes sur ce site ou sur d’autres sites.", "Les cookies publicitaires permettent à Google et à ses partenaires de diffuser des annonces selon vos visites sur ce site et ailleurs sur Internet. Vous pouvez désactiver les annonces personnalisées sur https://adssettings.google.com et lire comment Google utilise les données sur https://policies.google.com/technologies/partner-sites."] },
        { heading: "Protection des données", body: ["Nous prenons des mesures de sécurité appropriées contre l’accès, la modification, la divulgation ou la destruction non autorisés des informations. Toutefois, aucune transmission en ligne ni méthode de stockage électronique n’est sécurisée à 100 %."] },
        { heading: "Partage des informations", body: ["Nous ne vendons ni ne louons de données personnelles. Les régies publicitaires collectent des données au moyen de leurs propres cookies, comme indiqué dans la section Publicité. Des informations agrégées et non identifiantes peuvent être partagées à des fins d’analyse."] },
        { heading: "Vos droits", body: ["Vous disposez des droits suivants concernant vos données :"], items: ["Le droit d’accéder à vos données personnelles.", "Le droit de rectifier des données inexactes.", "Le droit de demander la suppression de vos données.", "Le droit de vous opposer au traitement de vos données."] },
        { heading: "Modifications de cette politique", body: ["Nous pouvons mettre à jour cette politique de confidentialité. Toute modification sera publiée sur cette page avec une nouvelle date de mise à jour."] },
        { heading: "Contact", body: ["Pour toute question sur cette politique, contactez info@xfontat.com."] },
      ],
    },
    terms: {
      title: "Conditions d’utilisation",
      description: "Consultez les conditions d’utilisation de xfontat et les licences propres à chaque fichier de police.",
      sections: [
        { heading: "Acceptation des conditions", body: ["Dernière mise à jour : novembre 2025.", "En utilisant xfontat, vous acceptez de respecter ces conditions. Si vous ne les acceptez pas, veuillez ne pas utiliser le site."] },
        { heading: "Utilisation des polices", body: ["Les polices du site sont mises à disposition selon les conditions suivantes :"], items: ["Vous pouvez télécharger les polices gratuitement ; l’usage commercial dépend de la licence de chaque police.", "Vous ne pouvez pas revendre les polices ni les distribuer comme fichiers de police séparés.", "Vous pouvez intégrer les polices à vos projets et produits.", "Veuillez respecter les droits de propriété intellectuelle des créateurs d’origine."] },
        { heading: "Droits de propriété intellectuelle", body: ["Toutes les polices disponibles sur le site appartiennent à leurs propriétaires et créateurs respectifs. Nous les proposons au service de la communauté et respectons les droits de tous les créateurs."] },
        { heading: "Restrictions d’utilisation", body: ["Il vous est interdit de :"], items: ["Utiliser le site d’une manière contraire aux lois locales ou internationales.", "Tenter d’accéder sans autorisation aux systèmes du site.", "Publier du contenu nuisible ou abusif sur le site.", "Utiliser des outils automatisés pour collecter des données du site sans autorisation.", "Porter atteinte aux droits de propriété intellectuelle d’un tiers."] },
        { heading: "Exclusion de garantie", body: ["Les polices et services sont fournis « en l’état », sans garantie d’aucune sorte. Nous ne garantissons ni l’absence d’erreurs dans les polices ni le fonctionnement continu du site. Vous utilisez le site et les polices à vos propres risques."] },
        { heading: "Limitation de responsabilité", body: ["Nous ne sommes pas responsables des dommages directs, indirects, accessoires, spéciaux ou consécutifs résultant de l’utilisation du site ou des polices, ou de l’impossibilité de les utiliser."] },
        { heading: "Modifications", body: ["Nous nous réservons le droit de modifier ces conditions à tout moment. Les modifications seront publiées sur cette page avec une nouvelle date de mise à jour. En continuant à utiliser le site, vous acceptez les modifications."] },
        { heading: "Droit applicable", body: ["Ces conditions sont régies et interprétées conformément aux lois applicables, sans égard aux règles de conflit de lois."] },
        { heading: "Contact", body: ["Pour toute question sur ces conditions, contactez info@xfontat.com."] },
      ],
    },
  },
};

// English and French versions of the guides in collectionsData.ts.
export const localizedCollectionGuides: Record<SiteLocale, Record<string, { heading: string; steps: string[]; note?: string }>> = {
  en: {
    "khotot-inshot": {
      heading: "How to add an Arabic font to InShot",
      steps: [
        "Open the page of a font you like, press the download button and keep the TTF or OTF file on your device. On iPhone, save it in the Files app.",
        "If the download is a ZIP, unzip it first so you can see the font file itself.",
        "Open your project in InShot, tap Text and type your Arabic text.",
        "Open the fonts tab, tap the add or Import button and pick the font file.",
        "The font now appears in the list. Select it, then set its size, color and position.",
      ],
      note: "Button names and positions vary with the app and system version. If letters look disconnected, try another font or update the app.",
    },
    "khotot-capcut": {
      heading: "How to add an Arabic font to CapCut",
      steps: [
        "Download the TTF or OTF file from the font’s page, and unzip it if it is a ZIP.",
        "On a phone: open the project, tap Text, then Add text, and open the fonts tab. If your version shows an upload or add button, tap it and pick the font file.",
        "On a computer: install the font first (Windows: right-click the file and choose Install; Mac: open it in Font Book), then restart CapCut.",
        "Choose the font from the list (on a computer it is among the system fonts), then set its size, color and animation.",
      ],
      note: "Uploading fonts on a phone depends on your CapCut version and country. If there is no upload button, write the text with our Arabic font generator and add it as a transparent PNG.",
    },
    "khotot-android": {
      heading: "How do I use an Arabic font on an Android phone?",
      steps: [
        "Open the font’s page, press the download button and save the TTF file in Downloads.",
        "If the download is a ZIP, unzip it first so you can see the font file itself.",
        "In apps that accept fonts, such as InShot and CapCut, open the text settings, choose to import a font and pick the file from Downloads.",
        "Type your Arabic text, choose the font from the list, then set its size and color.",
      ],
      note: "Most Android phones cannot change the system font with an outside file. Some brands, such as Samsung, offer fonts from their own store in Settings. Steps vary by brand and version.",
    },
    "khotot-iphone": {
      heading: "Can I change the iPhone font to an Arabic font?",
      steps: [
        "iOS does not let you change the system font itself; the iPhone keeps Apple’s font.",
        "You can use the font in apps that accept outside fonts, such as InShot and CapCut: save the file in the Files app, then import it from the text settings.",
        "To design on a computer, download the font and install it, then use it in your design app for iPhone-style images.",
      ],
      note: "Steps change with the app and system version.",
    },
  },
  fr: {
    "khotot-inshot": {
      heading: "Comment ajouter une police arabe à InShot",
      steps: [
        "Ouvrez la page d’une police, appuyez sur le bouton de téléchargement et gardez le fichier TTF ou OTF sur votre appareil. Sur iPhone, enregistrez-le dans l’app Fichiers.",
        "Si le téléchargement est un ZIP, décompressez-le d’abord pour voir le fichier de police.",
        "Ouvrez votre projet dans InShot, touchez Texte et saisissez votre texte arabe.",
        "Ouvrez l’onglet des polices, touchez le bouton d’ajout ou Importer, puis choisissez le fichier.",
        "La police apparaît dans la liste. Sélectionnez-la, puis réglez la taille, la couleur et la position.",
      ],
      note: "Le nom et la place des boutons varient selon la version de l’app et du système. Si les lettres sont détachées, essayez une autre police ou mettez l’app à jour.",
    },
    "khotot-capcut": {
      heading: "Comment ajouter une police arabe à CapCut",
      steps: [
        "Téléchargez le fichier TTF ou OTF depuis la page de la police, et décompressez-le s’il s’agit d’un ZIP.",
        "Sur téléphone : ouvrez le projet, touchez Texte puis Ajouter du texte, et ouvrez l’onglet des polices. Si votre version affiche un bouton d’import, touchez-le et choisissez le fichier.",
        "Sur ordinateur : installez d’abord la police (Windows : clic droit sur le fichier puis Installer ; Mac : ouvrez-la dans Livre des polices), puis redémarrez CapCut.",
        "Choisissez la police dans la liste (sur ordinateur, elle figure parmi les polices du système), puis réglez la taille, la couleur et l’animation.",
      ],
      note: "L’import de polices sur téléphone dépend de la version de CapCut et du pays. Sans bouton d’import, écrivez le texte avec notre générateur de police arabe et ajoutez-le en PNG transparent.",
    },
    "khotot-android": {
      heading: "Comment utiliser une police arabe sur un téléphone Android ?",
      steps: [
        "Ouvrez la page de la police, appuyez sur le bouton de téléchargement et enregistrez le fichier TTF dans Téléchargements.",
        "Si le téléchargement est un ZIP, décompressez-le d’abord pour voir le fichier de police.",
        "Dans les apps qui acceptent les polices, comme InShot et CapCut, ouvrez les réglages du texte, importez une police et choisissez le fichier dans Téléchargements.",
        "Saisissez votre texte arabe, choisissez la police dans la liste, puis réglez la taille et la couleur.",
      ],
      note: "La plupart des téléphones Android ne permettent pas de changer la police du système avec un fichier externe. Certaines marques, comme Samsung, proposent des polices de leur boutique dans les Réglages. Les étapes varient selon la marque et la version.",
    },
    "khotot-iphone": {
      heading: "Peut-on remplacer la police de l’iPhone par une police arabe ?",
      steps: [
        "iOS ne permet pas de changer la police du système : l’iPhone garde celle d’Apple.",
        "Vous pouvez utiliser la police dans les apps qui acceptent des polices externes, comme InShot et CapCut : enregistrez le fichier dans l’app Fichiers, puis importez-le depuis les réglages du texte.",
        "Pour créer sur ordinateur, téléchargez et installez la police, puis utilisez-la dans votre logiciel pour des visuels de style iPhone.",
      ],
      note: "Les étapes changent selon l’app et la version du système.",
    },
  },
};

export function localizedCollectionFaqs(title: string, locale: SiteLocale): Array<{ question: string; answer: string }> {
  return locale === "fr"
    ? [
        { question: `Comment choisir une police dans « ${title} » ?`, answer: "Prévisualisez le texte exact à sa taille prévue et vérifiez sa lisibilité. Consultez la fiche du fichier avant de le choisir." },
        { question: "Puis-je utiliser ces polices à des fins commerciales ?", answer: "Les droits d’utilisation varient selon chaque fichier. Consultez sa licence et sa source avant tout usage commercial ou redistribution." },
        { question: "Quels formats de fichiers sont disponibles ?", answer: "Les fichiers sont au format TTF ou OTF, acceptés par Windows, macOS et la plupart des logiciels de design. Le format exact figure sur la page de chaque police." },
      ]
    : [
        { question: `How should I choose a font from “${title}”?`, answer: "Preview the exact text at its intended size and check readability. Review the individual file page before choosing a font." },
        { question: "Can I use these fonts commercially?", answer: "Usage rights vary by file. Check its license and source before commercial use or redistribution." },
        { question: "Which file formats are available?", answer: "The files are TTF or OTF, which Windows, macOS and most design apps accept. Each font’s page shows its exact format." },
      ];
}
