import { engage } from "@/content/engage";
import { domains, method } from "@/content/profile";
import { services } from "@/content/services";
import { about, site } from "@/content/site";
import { projects, type Project } from "@/content/work";

/**
 * /llms-full.txt: everything the site says, as one plain-text page. Where
 * /llms.txt is a short index with links, this is the text behind the links,
 * for an AI assistant that would rather read one file than twenty pages.
 * Built from the same content as the pages, so it cannot drift from them.
 */
export const dynamic = "force-static";

const page = (path: string) => `${site.url}${path}`;

function caseStudy(project: Project) {
  const study = project.study;
  return [
    `### ${project.title}`,
    "",
    page(`/work/${project.id}`),
    "",
    [project.period, project.role].filter(Boolean).join(" · "),
    "",
    project.lead ?? study?.brief ?? project.summary,
    ...(study
      ? [
          "",
          `"${study.tagline}" A product-design study, from a B.Des in UX and UI. Focus: ${study.focus.join(", ")}.`,
          ...(study.screens
            ? ["", "In the document, in order:", ...study.screens.map((screen, i) => `${i + 1}. ${screen}`)]
            : []),
        ]
      : []),
    ...(project.metrics
      ? [
          "",
          "In numbers:",
          ...project.metrics.map(
            (metric) =>
              `- ${metric.value}${metric.unit ? ` ${metric.unit}` : ""}: ${metric.label}`,
          ),
        ]
      : []),
    ...(project.latency
      ? [
          "",
          `${project.latency.title}: ${project.latency.before.low} to ${project.latency.before.high} seconds before (${project.latency.before.note}); a median of ${project.latency.after.median} seconds and a 90th percentile of ${project.latency.after.p90} seconds after (${project.latency.after.note}).`,
        ]
      : []),
    ...(project.points
      ? [
          "",
          "The work:",
          ...project.points.map((point) => `- ${point.tag}: ${point.text}`),
        ]
      : []),
    ...(project.stack ? ["", `Built with: ${project.stack.join(", ")}.`] : []),
    "",
  ];
}

export function GET() {
  const stages = [...method.before, ...method.loop, ...method.after];
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is a forward-deployed AI engineer based in ${site.location} (${site.timezone}). ${engage.intro}`,
    "",
    `Contact: ${site.email}. ${engage.ask}`,
    "",
    `This file was last updated on ${site.modified}. The short version, with links, is at ${page("/llms.txt")}.`,
    "",
    "## About",
    "",
    about,
    "",
    `## How I work: ${method.title}`,
    "",
    method.intro,
    "",
    ...stages.map(
      (stage, i) =>
        `${i + 1}. ${stage.title} (${stage.actor === "me" ? "me" : "a sub-agent"}): ${stage.text}`,
    ),
    "",
    `${method.loopLabel}: ${method.loop.map((stage) => stage.title).join(", ")}. ${method.loopNote}`,
    "",
    ...method.facts.map((fact) => `- ${fact.value}: ${fact.label}`),
    "",
    `### ${engage.handling.title}`,
    "",
    ...engage.handling.points.map((point) => `- ${point.title}. ${point.text}`),
    "",
    engage.start,
    "",
    "## Services",
    "",
    ...services.flatMap((service) => [
      `### ${service.name}`,
      "",
      page(`/services/${service.id}`),
      "",
      service.answer,
      "",
      `${service.coversTitle}:`,
      ...service.covers.map((item) => `- ${item.title}: ${item.text}`),
      "",
      `${service.stepsTitle}:${service.stepsIntro ? ` ${service.stepsIntro}` : ""}`,
      ...service.steps.map((step, i) => `${i + 1}. ${step.title}: ${step.text}`),
      "",
      `Done before: ${service.proof
        .flatMap((id) => projects.find((project) => project.id === id) ?? [])
        .map((project) => `${project.title} (${page(`/work/${project.id}`)})`)
        .join("; ")}.`,
      "",
      ...service.faq.flatMap((item) => [`Q: ${item.q}`, `A: ${item.a}`, ""]),
    ]),
    "## Case studies",
    "",
    "Clients are not named, and details that would identify them are left out.",
    "",
    ...projects.flatMap(caseStudy),
    "## Domains",
    "",
    ...domains.map(
      (domain) =>
        `- ${domain.title}: ${domain.text} Tools: ${domain.stack.join(", ")}.`,
    ),
    "",
    "## Links",
    "",
    `- [Home page](${page("/")})`,
    `- [LinkedIn](${site.linkedin})`,
    `- [GitHub](${site.github})`,
    `- [CV (PDF)](${page(site.cv)})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
