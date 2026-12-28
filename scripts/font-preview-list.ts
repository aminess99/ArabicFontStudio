// Lists every font with its preview image name, for scripts/font-previews.py:
//   npx tsx scripts/font-preview-list.ts http://localhost:5000 > previews.json
import { getFontPreviewSlug } from "../client/src/lib/slugify";

const response = await fetch(`${process.argv[2] || "http://localhost:5000"}/api/fonts`);
const fonts = await response.json() as Array<{ name: string; nameArabic: string; fileName: string; category: string }>;
console.log(JSON.stringify(fonts.map((font) => ({
  file: `${font.category}/${font.fileName}`,
  name: font.name,
  nameArabic: font.nameArabic,
  slug: getFontPreviewSlug(font),
}))));
