import { ProjectsData, projectDescription } from "../lib/projects-data";
import type { Locale } from "../lib/locale-path";
import initTranslations from "@/app/i18n";
import ProjectCard from "./ProjectCard";

export default async function ProjectsSection({ locale }: { locale: Locale }) {
  const { t } = await initTranslations(locale, ["translation"]);
  return (
    <>
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{t("projects.title")}</h1>
        <p className="text-base md:text-lg lg:text-xl md:mb-10">{t("projects.subtitle")}</p>
      </div>
      <div className="grid lg:grid-cols-2 grid-cols-1 lg:gap-24 justify-items-center">
        {ProjectsData.map((project) => (
          <ProjectCard
            key={project.id}
            id={project.id}
            title={project.title}
            description={projectDescription(project, locale)}
            technologies={project.technologies}
            image={project.cardImage}
            gitHubLink={project.gitHubLink}
            demoLink={project.demoLink}
            locale={locale}
          />
        ))}
      </div>
    </>
  );
}
