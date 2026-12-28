// These files contain an empty glyph where the word "الله" should be, so names
// such as "عبد الله" come out incomplete in every program.
const MISSING_ALLAH_FILES = new Set(["Layla-Thuluth.ttf", "Layla-Ruqaa.ttf"]);

export function missesAllah(font: { fileName: string }): boolean {
  return MISSING_ALLAH_FILES.has(font.fileName);
}

export function missesAllahNote(locale: "ar" | "en" | "fr"): string {
  if (locale === "en") return "This font file does not draw the word “الله”, so names such as “عبد الله” appear incomplete. Choose another font for them.";
  if (locale === "fr") return "Ce fichier n’affiche pas le mot « الله » : un prénom comme « عبد الله » apparaît incomplet. Choisissez une autre police dans ce cas.";
  return "ملف هذا الخط لا يرسم كلمة «الله»، فتظهر أسماء مثل «عبد الله» ناقصة. اختر خطاً آخر لهذه النصوص.";
}
