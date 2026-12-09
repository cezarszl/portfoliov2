import i18nConfig from "@/app/i18nConfig";

export type Locale = (typeof i18nConfig.locales)[number];

export function localeFromPathname(pathname: string): Locale {
  const firstSegment = pathname.split("/")[1];
  return i18nConfig.locales.includes(firstSegment)
    ? firstSegment
    : i18nConfig.defaultLocale;
}

export function stripLocale(pathname: string): string {
  const firstSegment = pathname.split("/")[1];
  if (!i18nConfig.locales.includes(firstSegment)) return pathname || "/";
  return pathname.slice(firstSegment.length + 1) || "/";
}

export function localePath(pathname: string, locale: Locale): string {
  const path = stripLocale(pathname);
  return locale === i18nConfig.defaultLocale ? path : `/${locale}${path}`;
}
