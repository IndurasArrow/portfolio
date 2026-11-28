import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study";
import { site } from "@/content/site";
import { projects } from "@/content/work";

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
  const description = project.lead ?? project.study?.brief ?? project.summary;
  return {
    title: project.title,
    description,
    alternates: { canonical: `/work/${project.id}` },
    openGraph: {
      type: "article",
      url: `/work/${project.id}`,
      siteName: site.name,
      title: `${project.title} · ${site.name}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} · ${site.name}`,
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
  if (!projects.some((project) => project.id === id)) notFound();
  return <CaseStudy id={id} />;
}
