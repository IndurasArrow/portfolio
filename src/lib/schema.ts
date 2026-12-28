import type { Question, Service } from "@/content/services";
import { services } from "@/content/services";
import { site } from "@/content/site";
import type { Project } from "@/content/work";

/**
 * Structured data (schema.org JSON-LD): what a search engine or an AI
 * assistant reads to learn who this is, what is offered and how the pages
 * relate. Every node has an `@id`, so a page can point at the person or the
 * site without repeating them.
 */
const at = (path = "") => `${site.url}${path}`;

export const personId = at("/#person");
export const websiteId = at("/#website");
export const serviceId = (id: string) => at(`/services/${id}#service`);

export const person = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  url: at("/"),
  email: `mailto:${site.email}`,
  jobTitle: site.role,
  description: site.description,
  worksFor: { "@type": "Organization", name: site.employer },
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "MIT Pune" },
    { "@type": "CollegeOrUniversity", name: "IIT Guwahati" },
  ],
  knowsAbout: [...site.focus, ...services.map((service) => service.name)],
  sameAs: [site.linkedin, site.github],
  makesOffer: services.map((service) => ({
    "@type": "Offer",
    itemOffered: { "@id": serviceId(service.id) },
  })),
};

export const website = {
  "@type": "WebSite",
  "@id": websiteId,
  url: at("/"),
  name: site.name,
  description: site.description,
  inLanguage: "en",
  publisher: { "@id": personId },
};

/** The home page is a page about a person. */
export const profilePage = {
  "@type": "ProfilePage",
  "@id": at("/#profile"),
  url: at("/"),
  name: site.title,
  dateModified: site.modified,
  isPartOf: { "@id": websiteId },
  mainEntity: { "@id": personId },
};

export const faqPage = (path: string, questions: readonly Question[]) => ({
  "@type": "FAQPage",
  "@id": at(`${path}#faq`),
  mainEntity: questions.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
});

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: at(item.path),
  })),
});

export const serviceNode = (service: Service) => ({
  "@type": "Service",
  "@id": serviceId(service.id),
  name: service.name,
  serviceType: service.name,
  description: service.answer,
  url: at(`/services/${service.id}`),
  provider: { "@id": personId },
});

/** The day every case study first had a page of its own. */
const caseStudiesPublished = "2026-11-29";

export const caseStudy = (project: Project, description: string) => ({
  "@type": "Article",
  "@id": at(`/work/${project.id}#article`),
  headline: project.title,
  description,
  url: at(`/work/${project.id}`),
  mainEntityOfPage: at(`/work/${project.id}`),
  // The picture a link to the page is shown with (`opengraph-image.tsx`).
  image: at(`/work/${project.id}/opengraph-image`),
  datePublished: caseStudiesPublished,
  dateModified: site.modified,
  author: { "@id": personId },
  publisher: { "@id": personId },
  isPartOf: { "@id": websiteId },
  inLanguage: "en",
  ...(project.stack ? { keywords: project.stack.join(", ") } : {}),
});

export const graph = (...nodes: object[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});
