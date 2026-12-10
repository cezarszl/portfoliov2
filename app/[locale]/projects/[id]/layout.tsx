import { notFound } from "next/navigation";
import { ProjectsData } from "../../lib/projects-data";

export default async function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!ProjectsData.some((project) => String(project.id) === id)) notFound();
  return children;
}
