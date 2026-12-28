import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/content/site";
import { projects, type Project } from "@/content/work";
import { breadcrumbs, caseStudy, graph } from "@/lib/schema";

const describe = (project: Project) =>
  project.description ??
  project.lead ??
  project.study?.brief ??
  project.summary;

/**
 * A case study on a page of its own: the address to send someone, and what
 * a search engine or a link preview sees. On the home page the same content
 * opens in the viewer.
 */
export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) return {};
  const description = describe(project);
  const title = project.searchTitle ?? project.title;
  return {
    title,
    description,
    alternates: { canonical: `/work/${project.id}` },
    openGraph: {
      type: "article",
      url: `/work/${project.id}`,
      siteName: site.name,
      title: `${title} · ${site.name}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${site.name}`,
      description,
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();
  return (
    <>
      <JsonLd
        data={graph(
          caseStudy(project, describe(project)),
          breadcrumbs([
            { name: site.name, path: "/" },
            { name: "Work", path: "/#work" },
            { name: project.title, path: `/work/${project.id}` },
          ]),
        )}
      />
      <CaseStudy id={id} />
    </>
  );
}
