import PageShell from "../components/PageShell";
import SkillsSection from "../components/SkillsSection";
import { isLocale } from "../lib/locale-path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import initTranslations from "@/app/i18n";
import { pageMetadata } from "../lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { t } = await initTranslations(locale, ["translation"]);
  return pageMetadata({ locale, path: "/skills", title: t("seo.skills.title"), description: t("seo.skills.description") });
}

export default async function SkillsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <PageShell className="mx-auto my-32">
      <SkillsSection locale={locale} />
    </PageShell>
  );
}
