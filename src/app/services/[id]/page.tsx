import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ServicePage } from "@/components/service-page";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { breadcrumbs, faqPage, graph, serviceNode } from "@/lib/schema";

/**
 * One page per service: the address a search for that kind of project can
 * land on. The content is in `src/content/services.ts`.
 */
export function generateStaticParams() {
  return services.map((service) => ({ id: service.id }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const service = services.find((item) => item.id === id);
  if (!service) return {};
  const path = `/services/${service.id}`;
  return {
    title: service.metaTitle,
    description: service.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: `${service.metaTitle} · ${site.name}`,
      description: service.description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.metaTitle} · ${site.name}`,
      description: service.description,
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = services.find((item) => item.id === id);
  if (!service) notFound();
  const path = `/services/${service.id}`;
  return (
    <>
      <JsonLd
        data={graph(
          serviceNode(service),
          faqPage(path, service.faq),
          breadcrumbs([
            { name: site.name, path: "/" },
            { name: "Work with me", path: "/#services" },
            { name: service.name, path },
          ]),
        )}
      />
      <ServicePage service={service} />
    </>
  );
}
