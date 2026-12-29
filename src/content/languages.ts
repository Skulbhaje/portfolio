/**
 * Language codes documented by GTranslate's free website widget.
 * https://gtranslate.io/
 * Keep the codes here so the provider and language picker can be updated independently.
 */
export const widgetLanguages = [
  "en", "af", "sq", "am", "ar", "hy", "az", "eu", "be", "bn", "bs", "bg",
  "ca", "ceb", "ny", "zh-CN", "zh-TW", "co", "hr", "cs", "da", "nl",
  "eo", "et", "tl", "fi", "fr", "fy", "gl", "ka", "de", "el", "gu",
  "ht", "ha", "haw", "iw", "hi", "hmn", "hu", "is", "ig", "id", "ga",
  "it", "ja", "jw", "kn", "kk", "km", "ko", "ku", "ky", "lo", "la",
  "lv", "lt", "lb", "mk", "mg", "ms", "ml", "mt", "mi", "mr", "mn",
  "my", "ne", "no", "ps", "fa", "pl", "pt", "pa", "ro", "ru", "sm",
  "gd", "sr", "st", "sn", "sd", "si", "sk", "sl", "so", "es", "su",
  "sw", "sv", "tg", "ta", "te", "th", "tr", "uk", "ur", "uz", "vi",
  "cy", "xh", "yi", "yo", "zu",
] as const;

// Additional languages available in Google Translate's website translator.
// They are not advertised by the free GTranslate widget.
export const additionalLanguages = [
  ["as", "Assamese — অসমীয়া"],
  ["doi", "Dogri — डोगरी"],
  ["gom", "Konkani — कोंकणी"],
  ["mai", "Maithili — मैथिली"],
  ["mni-Mtei", "Meitei (Manipuri) — ꯃꯤꯇꯩꯂꯣꯟ"],
  ["or", "Odia — ଓଡ଼ିଆ"],
  ["sa", "Sanskrit — संस्कृतम्"],
  ["lus", "Mizo"],
  ["bho", "Bhojpuri — भोजपुरी"],
  ["oc", "Occitan — occitan"],
  ["lij", "Ligurian — lìgure"],
  ["lmo", "Lombard — lombard"],
  ["scn", "Sicilian — sicilianu"],
  ["szl", "Silesian — ślōnski"],
  ["li", "Limburgish — Limburgs"],
  ["ltg", "Latgalian — latgalīšu volūda"],
] as const;

const rightToLeft = new Set(["ar", "iw", "he", "fa", "ur", "ps", "sd", "yi"]);
export function isRightToLeft(language: string) {
  return rightToLeft.has(language.split("-")[0]);
}

export function normalizeWidgetLanguage(value: string) {
  const code = value.split("|").pop()?.trim();
  if (code === "he") return "iw";
  if (code === "jv") return "jw";
  return widgetLanguages.find((language) => language === code) ?? null;
}

export function htmlLanguage(language: string) {
  return language === "iw" ? "he" : language === "jw" ? "jv" : language;
}

export function englishName(code: string) {
  try {
    return new Intl.DisplayNames(["en"], { type: "language" }).of(htmlLanguage(code)) ?? code;
  } catch {
    return code;
  }
}

/** A translated copy of the current public route, not the canonical site. */
export function translatedPageUrl(path: string, language: string) {
  const source = new URL("https://skulbhaje.github.io/portfolio/");
  // usePathname supplies the route without Next.js's basePath or query string.
  const route = path.replace(/^\/+/, "").replace(/^portfolio(?:\/|$)/, "").replace(/\/+$/, "");
  if (route) source.pathname += route + "/";
  const translation = new URL("https://translate.google.com/translate");
  translation.search = new URLSearchParams({ sl: "en", tl: htmlLanguage(language), u: source.href }).toString();
  return translation.href;
}
