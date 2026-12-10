import Image from "next/image";
import { ProjectsData, projectDescription } from "../../lib/projects-data";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import { validExternalLink } from "../../lib/external-link";
import { isLocale } from "../../lib/locale-path";
import PageShell from "../../components/PageShell";
import initTranslations from "@/app/i18n";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { absoluteUrl, jsonLd, pageMetadata, seoLocalePath } from "../../lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ id: string; locale: string }> }): Promise<Metadata> {
  const { id, locale } = await params;
  if (!isLocale(locale)) notFound();
  const project = ProjectsData.find((item) => String(item.id) === id);
  if (!project) notFound();
  const description = (locale === "de" ? project.metaDescription_de : project.metaDescription_en) || projectDescription(project, locale).split(". ")[0] + ".";
  return pageMetadata({
    locale,
    path: `/projects/${id}`,
    title: `${project.title} | Cezary Szal`,
    description,
    image: project.socialImage || project.cardImage,
    imageAlt: project.imagePath1 ? project.title : locale === "de" ? `Projektgrafik zu ${project.title}` : `${project.title} project graphic`,
  });
}

export default async function Page({ params }: { params: Promise<{ id: string; locale: string }> }) {
  const { id, locale } = await params;
  if (!isLocale(locale)) notFound();
  const projectId = Number(id);
  const project = ProjectsData.find((project) => project.id === projectId);
  if (!project) notFound();
  const { t } = await initTranslations(locale, ["translation"]);
  const projectUrl = absoluteUrl(seoLocalePath(`/projects/${id}`, locale));

  return (
    <PageShell className="mx-auto my-32">
      {projectUrl && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: project.title,
        description: projectDescription(project, locale),
        url: projectUrl,
        image: absoluteUrl(project.socialImage || project.cardImage),
        inLanguage: locale,
        creator: { "@type": "Person", name: "Cezary Szal" },
        ...(validExternalLink(project.gitHubLink) ? { codeRepository: project.gitHubLink } : {}),
      }) }} />}
      <div>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
          {project.title}
        </h1>
        <p className="text-justify text-base md:text-lg lg:text-xl my-10">
          {projectDescription(project, locale)}
        </p>
        <div className="my-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
            {t("projects.details.technologies")}
          </h2>
          <p className="md:text-lg lg:text-xl my-10">{project.technologies}</p>
        </div>
        {project.detailSections?.map((section) => (
          <section className="my-10" key={section.heading_en}>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">{locale === "de" ? section.heading_de : section.heading_en}</h2>
            <p className="text-base md:text-lg lg:text-xl">{locale === "de" ? section.body_de : section.body_en}</p>
          </section>
        ))}
        {project.imagePath1 && project.imagePath2 ? <>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-10">
            {t("projects.details.screenshots")}
          </h2>
          <div className="grid grid-cols-1 gap-10 justify-items-center mb-16 w-auto">
          <Zoom>
            <Image
              src={project.imagePath1}
              alt={`${project.title} – ${t("projects.details.screenshots")} 1`}
              width={1500}
              height={843}
              sizes="(min-width: 1024px) 900px, calc(100vw - 32px)"
              className="z-10 w-"
            />
          </Zoom>
          <Zoom>
            <Image
              src={project.imagePath2}
              alt={`${project.title} – ${t("projects.details.screenshots")} 2`}
              width={1500}
              height={843}
              sizes="(min-width: 1024px) 900px, calc(100vw - 32px)"
              className="z-10"
            />
          </Zoom>
          </div>
        </> : <figure className="my-16 max-w-[900px] mx-auto">
          <Image src={project.cardImage} alt={locale === "de" ? `Projektgrafik zu ${project.title}` : `${project.title} project graphic`} width={1200} height={900} sizes="(min-width: 1024px) 900px, calc(100vw - 32px)" className="w-full h-auto" />
          <figcaption className="text-sm text-gray-300 mt-3">{locale === "de" ? "Illustrative Projektgrafik, kein Screenshot der Anwendung." : "Illustrative project graphic, not an application screenshot."}</figcaption>
        </figure>}
        {validExternalLink(project.demoLink) && (
          <div className="my-10">
            <h3 className="text-1xl md:text-2xl lg:text-3xl font-bold mb-4">
              {t("projects.details.demo")}
            </h3>
            <a
              className="text-base md:text-lg lg:text-xl md:mb-10"
              href={project.demoLink}
            >
              {project.demoLink}
            </a>
          </div>
        )}
        {validExternalLink(project.applicationLink || "") && <div className="my-10">
          <h3 className="text-1xl md:text-2xl lg:text-3xl font-bold mb-4">{locale === "de" ? "Private Anwendung (Anmeldung erforderlich)" : "Private application (sign-in required)"}</h3>
          <a className="text-base md:text-lg lg:text-xl" href={project.applicationLink}>{project.applicationLink}</a>
        </div>}
        {validExternalLink(project.gitHubLink) && <div>
          <h3 className="text-1xl md:text-2xl lg:text-3xl font-bold mb-4">
            {t("projects.details.github")}
          </h3>
          <a
            className="text-base md:text-lg lg:text-xl md:mb-10"
            href={project.gitHubLink}
          >
            {project.gitHubLink}
          </a>
        </div>}
      </div>
    </PageShell>
  );
}
