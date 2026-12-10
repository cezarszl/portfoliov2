import { ProjectsData, projectDescription } from "../lib/projects-data";
import type { Locale } from "../lib/locale-path";
import initTranslations from "@/app/i18n";
import ProjectCard from "./ProjectCard";
import Image from "next/image";

export default async function ProjectsSection({ locale, prioritizeFirstImage = false, headingLevel = 1 }: { locale: Locale; prioritizeFirstImage?: boolean; headingLevel?: 1 | 2 }) {
  const { t } = await initTranslations(locale, ["translation"]);
  return (
    <>
      <div className="text-center">
        {headingLevel === 1
          ? <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{t("projects.title")}</h1>
          : <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{t("projects.title")}</h2>}
        <p className="text-base md:text-lg lg:text-xl md:mb-10">{t("projects.subtitle")}</p>
      </div>
      <div className="grid lg:grid-cols-2 grid-cols-1 lg:gap-24 justify-items-center">
        {ProjectsData.map((project, index) => (
          <ProjectCard
            key={project.id}
            id={project.id}
            title={project.title}
            description={projectDescription(project, locale)}
            technologies={project.technologies}
            imageElement={
              <Image
                src={project.cardImage}
                alt=""
                aria-hidden="true"
                fill
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 400px, calc(100vw - 40px)"
                quality={85}
                className="object-cover object-center"
                {...(prioritizeFirstImage && index === 0
                  ? { preload: true, fetchPriority: "high" }
                  : { loading: "lazy" })}
              />
            }
            headingLevel={headingLevel === 1 ? 2 : 3}
            gitHubLink={project.gitHubLink}
            demoLink={project.demoLink}
            locale={locale}
          />
        ))}
      </div>
    </>
  );
}
