import PageShell from "../components/PageShell";
import ProjectsSection from "../components/ProjectsSection";
import { isLocale } from "../lib/locale-path";
import { notFound } from "next/navigation";

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <PageShell className="mx-10 md:mx-auto my-32">
      <ProjectsSection locale={locale} prioritizeFirstImage />
    </PageShell>
  );
}
