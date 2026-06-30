export const supportedLocales = ["zh", "en"] as const;
export type Locale = (typeof supportedLocales)[number];

export const LOCALE_STORAGE_KEY = "agent-flow-locale";

const legacyRouteSegments = new Set([
  "capabilities",
  "solutions",
  "technology",
  "demo",
  "docs"
]);

export function isLocale(value: string | undefined): value is Locale {
  return supportedLocales.includes(value as Locale);
}

export function getSavedLocale(): Locale | null {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(saved ?? undefined)) {
      return saved as Locale;
    }
    return null;
  } catch {
    return null;
  }
}

export function detectLocale(): Locale {
  const saved = getSavedLocale();
  if (saved) {
    return saved;
  }
  return window.navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

export function getInvalidLocaleFallback(): Locale {
  return getSavedLocale() ?? "en";
}

export function saveLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Browsing remains usable when storage is unavailable.
  }
}

export function localizedPath(
  locale: Locale,
  pathname: string,
  search = "",
  hash = ""
): string {
  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0];
  let contentSegments = segments;

  if (isLocale(firstSegment)) {
    contentSegments = segments.slice(1);
  } else if (firstSegment && !legacyRouteSegments.has(firstSegment)) {
    contentSegments = segments.slice(1);
  }

  const contentPath = contentSegments.length ? `/${contentSegments.join("/")}` : "";
  return `/${locale}${contentPath}${search}${hash}`;
}
