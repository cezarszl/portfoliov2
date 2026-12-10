import PageShell from "../components/PageShell";
import SkillsSection from "../components/SkillsSection";
import { isLocale } from "../lib/locale-path";
import { notFound } from "next/navigation";

export default async function SkillsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <PageShell className="mx-auto my-32">
      <SkillsSection locale={locale} />
    </PageShell>
  );
}
