import { notFound } from "next/navigation";
import { ProjectsData } from "../../lib/projects-data";

export default function ProjectLayout({
  children,
  params: { id },
}: {
  children: React.ReactNode;
  params: { id: string };
}) {
  if (!ProjectsData.some((project) => String(project.id) === id)) notFound();
  return children;
}
