import { projects } from "@/content/work";
import { renderPageImage } from "@/lib/og";

export const alt = "A case study by Divyansh Maewal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  return renderPageImage(size, {
    kicker: project?.highlight ?? "Case study",
    title: project?.title ?? "Work",
    note: project?.summary,
  });
}
