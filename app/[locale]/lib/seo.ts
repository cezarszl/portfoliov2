import type { Metadata } from "next";
import type { Locale } from "./locale-path";
import { localePath } from "./locale-path";

const configuredOrigin = process.env.SITE_URL || "https://portfolio-six-rosy-28.vercel.app";

export const siteOrigin = new URL(configuredOrigin);

if (siteOrigin.protocol !== "https:" || siteOrigin.pathname !== "/" || siteOrigin.search || siteOrigin.hash) {
  throw new Error("SITE_URL must be an HTTPS origin without a path, query, or fragment.");
}

export function absoluteUrl(path: string): string {
  return new URL(path, siteOrigin).toString();
}

export function seoLocalePath(path: string, locale: Locale): string {
  const localized = localePath(path, locale);
  return localized === "/" ? localized : localized.replace(/\/$/, "");
}

export function languageAlternates(path: string) {
  const english = absoluteUrl(seoLocalePath(path, "en"));
  const german = absoluteUrl(seoLocalePath(path, "de"));
  return { en: english, de: german, "x-default": english };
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
    alternates: {
      canonical,
      ...(alternates ? { languages: languageAlternates(path) } : {}),
    },
    openGraph: {
      type: "website",
      locale: locale === "de" ? "de_DE" : "en_US",
      alternateLocale: alternates ? [locale === "de" ? "en_US" : "de_DE"] : undefined,
      siteName: "Cezary Szal Portfolio",
      title,
      description,
      url: canonical,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function jsonLd(value: Record<string, unknown>): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
