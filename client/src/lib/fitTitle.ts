const MAX_TITLE_LENGTH = 65;

// Optional endings, dropped in order until the title fits a search result.
const OPTIONAL_ENDINGS = [
  /\s*\|\s*xfontat$/,
  /\s+مجاناً$/,
  /\s+—\s+(?:\d|All \d|تحميل جميع).*$/,
  /(?:\s+en arabe)?\s*:\s+\d+ (?:polices similaires|Similar Fonts)$/,
];

// Used by the server and SEOHead, so the rendered title matches the SSR one.
export function fitTitle(title: string): string {
  for (const ending of OPTIONAL_ENDINGS) {
    if (title.length <= MAX_TITLE_LENGTH) break;
    title = title.replace(ending, "");
  }
  return title;
}
