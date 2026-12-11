export const portfolioLocales = ["th", "en"] as const;
export type Locale = (typeof portfolioLocales)[number];

export function localizedPath(locale: Locale, path: string): string {
  if (locale === "th") return path;
  return path === "/" || path.startsWith("/#") ? "/en" + path.slice(1) : "/en" + path;
}

export function alternateLocalePath(locale: Locale, pathname: string) {
  const neutral = locale === "en" ? pathname.replace(/^\/en(?=\/|$)/, "") || "/" : pathname;
  return localizedPath(locale === "th" ? "en" : "th", neutral);
}
