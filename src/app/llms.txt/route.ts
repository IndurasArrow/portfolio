import { engage } from "@/content/engage";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { projects } from "@/content/work";

/**
 * /llms.txt: the site as one plain-text page, for AI assistants that read a
 * site on someone's behalf. Built from the same content as the pages.
 */
export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is a forward-deployed AI engineer based in ${site.location} (${site.timezone}). ${engage.intro}`,
    "",
    `Contact: ${site.email}. ${engage.ask}`,
    "",
    "## Services",
    "",
    ...services.map(
      (service) =>
        `- [${service.name}](${site.url}/services/${service.id}): ${service.answer}`,
    ),
    "",
    "## Case studies",
    "",
    ...projects.map(
      (project) =>
        `- [${project.title}](${site.url}/work/${project.id}): ${project.lead ?? project.summary}`,
    ),
    "",
    "## Links",
    "",
    `- [The whole site as one text file](${site.url}/llms-full.txt)`,
    `- [LinkedIn](${site.linkedin})`,
    `- [GitHub](${site.github})`,
    `- [CV (PDF)](${site.url}${site.cv})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
