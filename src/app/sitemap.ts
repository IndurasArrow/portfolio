import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { projects } from "@/content/work";

/**
 * When the content last changed. Search engines only trust this date if it
 * moves when the pages do, so it is `site.modified`, which is set by hand
 * with the content and not on every build.
 */
const lastModified = site.modified;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified },
    // Every service has a page of its own.
    ...services.map((service) => ({
      url: `${site.url}/services/${service.id}`,
      lastModified,
    })),
    // And so does every case study.
    ...projects.map((project) => ({
      url: `${site.url}/work/${project.id}`,
      lastModified,
    })),
  ];
}
