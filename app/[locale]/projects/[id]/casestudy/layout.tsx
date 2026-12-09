import { notFound } from "next/navigation";

export default async function CaseStudyLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (id !== "3") notFound();
  return children;
}
