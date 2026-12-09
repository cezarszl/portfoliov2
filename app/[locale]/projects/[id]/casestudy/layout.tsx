import { notFound } from "next/navigation";

export default function CaseStudyLayout({
  children,
  params: { id },
}: {
  children: React.ReactNode;
  params: { id: string };
}) {
  if (id !== "3") notFound();
  return children;
}
