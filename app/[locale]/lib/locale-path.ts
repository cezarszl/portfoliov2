export type Locale = "en" | "de";

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "de";
}

export function localeFromPathname(pathname: string): Locale {
  const firstSegment = pathname.split("/")[1];
  return isLocale(firstSegment)
    ? firstSegment
    : "en";
}

export function stripLocale(pathname: string): string {
  const firstSegment = pathname.split("/")[1];
  if (!isLocale(firstSegment)) return pathname || "/";
  return pathname.slice(firstSegment.length + 1) || "/";
}

export function localePath(pathname: string, locale: Locale): string {
  const path = stripLocale(pathname);
  return locale === "en" ? path : `/${locale}${path}`;
}
