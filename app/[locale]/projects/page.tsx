import PageShell from "../components/PageShell";
import ProjectsSection from "../components/ProjectsSection";
import { isLocale } from "../lib/locale-path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import initTranslations from "@/app/i18n";
import { pageMetadata } from "../lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { t } = await initTranslations(locale, ["translation"]);
  return pageMetadata({ locale, path: "/projects", title: t("seo.projects.title"), description: t("seo.projects.description") });
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <PageShell className="mx-10 md:mx-auto my-32">
      <ProjectsSection locale={locale} prioritizeFirstImage />
    </PageShell>
  );
}
