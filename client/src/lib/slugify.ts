function slugifyPart(value: string): string {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/(?:alfont|p30download)(?:[\s._-]*com)?/g, " ")
    .replace(/[._]+/g, " ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function legacySlugifyPart(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function stableHash(value: string): string {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

export function generateSlug(fontName: string, fileName: string, category: string): string {
  const base = slugifyPart(fontName) || slugifyPart(fileName) || "arabic-font";
  return base;
}

export function getCanonicalFontSlug(font: {
  slug?: string | null;
  name: string;
  fileName: string;
  category: string;
}): string {
  return font.slug || generateSlug(font.name, font.fileName, font.category);
}

export function generateLegacyNameSlug(fontName: string): string {
  return `${legacySlugifyPart(fontName)}-font`;
}

export function generateLegacyFontSlug(fontName: string, fileName: string, category: string): string {
  const base = legacySlugifyPart(fontName) || legacySlugifyPart(fileName) || "arabic-font";
  return `${base}-${stableHash(`${category}/${fileName}`)}-font`;
}

// Preview images are named after the font's original name. These files are
// displayed under another name (see displayNames in load-fonts.ts).
const PREVIEW_ORIGINAL_NAMES: Record<string, string> = {
  "A.Thuluth_p30download.com.ttf": "A.Thuluth p30download.com",
  "alfont_com_AlFont_com_4_1A.ttf": "alfont com AlFont com 4 1A",
  "alfont_com_AlFont_com_DTHULUTH-II.ttf": "alfont com AlFont com DTHULUTH II",
  "alfont_com_adoody.ttf": "alfont com adoody",
  "4.ttf": "4",
  "4_0.ttf": "4 0",
  "4_1.ttf": "4 1",
  "4_5.ttf": "4 5",
  "4_8.ttf": "4 8",
  "QWxuYXNlZWItUmVndWxhci5vdGYxNjU2NDg4NDM5ODI3.otf": "QWxuYXNlZWItUmVndWxhci5vdGYxNjU2NDg4NDM5ODI3",
  "A-Arslan-Wessam-B-A-Arslan-Wessam-B.ttf": "A Arslan Wessam B A Arslan Wessam B",
  "A Sardar Hoor otf.otf": "A Sardar Hoor otf",
  "ArefRuqaa-Bold-1.ttf": "ArefRuqaa Bold 1",
  "pHalls-Khodkar-phalls.com.ttf": "pHalls Khodkar phalls.com",
  "Sp_Morvarid-Normal_p30download.com.ttf": "Sp Morvarid Normal p30download.com",
};

export function getFontPreviewSlug(font: { name: string; fileName: string; category: string }): string {
  const name = PREVIEW_ORIGINAL_NAMES[font.fileName] ?? font.name;
  return generateLegacyFontSlug(name, font.fileName, font.category);
}

export function getFontIdentity(category: string, fileName: string): string {
  return `${category}/${fileName}`;
}

export function buildCleanFontSlugAssignments(
  fonts: Array<{ name: string; fileName: string; category: string }>,
): Map<string, string> {
  const records = fonts.map((font) => ({
    ...font,
    identity: getFontIdentity(font.category, font.fileName),
    base: slugifyPart(font.name) || slugifyPart(font.fileName) || "arabic-font",
  })).sort((a, b) => a.identity.localeCompare(b.identity));
  const used = new Set<string>();
  const result = new Map<string, string>();
  const nextSuffix = new Map<string, number>();
  for (const record of records) {
    let candidate = record.base;
    if (used.has(candidate)) {
      let suffix = nextSuffix.get(record.base) || 2;
      candidate = `${record.base}-${suffix}`;
      while (used.has(candidate)) {
        suffix += 1;
        candidate = `${record.base}-${suffix}`;
      }
      nextSuffix.set(record.base, suffix + 1);
    }
    used.add(candidate);
    result.set(record.identity, candidate);
  }
  return result;
}

// Browsers keep these images for 30 days: raise the version after redrawing them.
export function getFontPreviewUrl(font: { name: string; fileName: string; category: string }): string {
  return `/font-previews/${getFontPreviewSlug(font)}.webp?v=2`;
}
