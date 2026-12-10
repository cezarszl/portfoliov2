import type { MetadataRoute } from "next";
import { ProjectsData } from "./[locale]/lib/projects-data";
import { languageAlternates, seoLocalePath, siteOrigin } from "./[locale]/lib/seo";
import type { Locale } from "./[locale]/lib/locale-path";

const staticPaths = ["/", "/about", "/skills", "/projects", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin;
  if (!origin) return [];

  const paths = [
    ...staticPaths,
    ...ProjectsData.map((project) => `/projects/${project.id}`),
    "/projects/3/casestudy",
  ];
  const locales: Locale[] = ["en", "de"];
  const entries = paths.flatMap((path) => locales.map((locale) => ({
    url: new URL(seoLocalePath(path, locale), origin).toString(),
    alternates: { languages: languageAlternates(path) },
  })));

  return [
    ...entries,
    { url: new URL("/de/impressum", origin).toString() },
  ];
}
