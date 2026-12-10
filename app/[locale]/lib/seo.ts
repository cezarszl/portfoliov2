import type { Metadata } from "next";
import type { Locale } from "./locale-path";
import { localePath } from "./locale-path";

const configuredOrigin = process.env.SITE_URL;

export const siteOrigin = configuredOrigin ? new URL(configuredOrigin) : null;

if (siteOrigin && (siteOrigin.protocol !== "https:" || siteOrigin.pathname !== "/" || siteOrigin.search || siteOrigin.hash)) {
  throw new Error("SITE_URL must be an HTTPS origin without a path, query, or fragment.");
}

export function absoluteUrl(path: string): string | undefined {
  return siteOrigin ? new URL(path, siteOrigin).toString() : undefined;
}

export function seoLocalePath(path: string, locale: Locale): string {
  const localized = localePath(path, locale);
  return localized === "/" ? localized : localized.replace(/\/$/, "");
}

export function languageAlternates(path: string) {
  const english = absoluteUrl(seoLocalePath(path, "en"));
  const german = absoluteUrl(seoLocalePath(path, "de"));
  return english && german ? { en: english, de: german, "x-default": english } : undefined;
}

export function pageMetadata({
  locale,
  path,
  title,
  description,
  image = "/images/about.webp",
  imageAlt = "Cezary Szal portrait",
  alternates = true,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  alternates?: boolean;
}): Metadata {
  const canonical = absoluteUrl(seoLocalePath(path, locale));
  const imageUrl = absoluteUrl(image);

  return {
    title,
    description,
    alternates: canonical ? {
      canonical,
      ...(alternates ? { languages: languageAlternates(path) } : {}),
    } : undefined,
    openGraph: {
      type: "website",
      locale: locale === "de" ? "de_DE" : "en_US",
      alternateLocale: alternates ? [locale === "de" ? "en_US" : "de_DE"] : undefined,
      siteName: "Cezary Szal Portfolio",
      title,
      description,
      url: canonical,
      images: imageUrl ? [{ url: imageUrl, alt: imageAlt }] : undefined,
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}

export function jsonLd(value: Record<string, unknown>): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
