import { ArrowRightIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { enquiryHref } from "@/content/engage";
import { services, type Service } from "@/content/services";
import { site } from "@/content/site";
import {
  projects,
  type Figure,
  type Latency,
  type Project,
} from "@/content/work";
import { Enquire } from "./enquire";
import { Faq } from "./faq";
import { FigureView } from "./figures";
import { LatencyBars } from "./viewer";

type Diagram = { project: Project; key: string } & (
  | { latency: Latency }
  | { figure: Figure }
);

/**
 * A service on a page of its own, for someone who arrives from a search and
 * has not seen the rest of the site: the answer first, then what the work
 * covers, how it runs, where it has been done, and the questions about it.
 */
export function ServicePage({ service }: { service: Service }) {
  const proof = service.proof.flatMap(
    (id) => projects.find((project) => project.id === id) ?? [],
  );
  const others = services.filter((item) => item.id !== service.id);
  const find = (id: string) => projects.find((project) => project.id === id);
  // Figures and diagrams are read from the case studies, not repeated here.
  const numbers = service.numbers.flatMap(([id, index]) => {
    const project = find(id);
    const metric = project?.metrics?.[index];
    return project && metric ? [{ project, metric }] : [];
  });
  const diagrams = (service.diagrams ?? []).flatMap(
    ({ project: id, figure }): Diagram[] => {
      const project = find(id);
      if (!project) return [];
      if (figure === "latency")
        return project.latency
          ? [{ project, key: `${id}-latency`, latency: project.latency }]
          : [];
      const found = project.figures?.find((item) => item.title === figure);
      return found ? [{ project, key: `${id}-${figure}`, figure: found }] : [];
    },
  );

  return (
    <main id="main" className="mt-24 flex w-full flex-col items-center pb-16">
      <div className="relative w-11/12 max-w-7xl">
        {/* The swarm draws the service's form beside the title. */}
        <div
          aria-hidden="true"
          data-shape={service.shape}
          data-label={service.name}
          className="pointer-events-none absolute right-0 top-0 hidden h-44 w-44 lg:block"
        />
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-x-2">
            <li>
              <Link
                href="/"
                className="tap inline-flex items-center py-2 transition-colors hover:text-foreground"
              >
                {site.name}
              </Link>
            </li>
            {/* Each separator is part of the step after it, so a line that
                wraps never ends in one. */}
            <li className="flex items-baseline gap-x-2">
              <span aria-hidden="true" className="opacity-40">
                /
              </span>
              <Link
                href="/#services"
                className="tap inline-flex items-center py-2 transition-colors hover:text-foreground"
              >
                Work with me
              </Link>
            </li>
            <li
              aria-current="page"
              className="flex items-baseline gap-x-2 py-2 text-foreground"
            >
              <span
                aria-hidden="true"
                className="text-muted-foreground opacity-40"
              >
                /
              </span>
              {service.name}
            </li>
          </ol>
        </nav>

        {/* Kept clear of the swarm's stage on wide screens. */}
        <div className="lg:pr-52">
          <h1 className="mt-6 max-w-4xl text-balance text-4xl font-light md:text-5xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-3xl text-2xl font-normal leading-snug text-foreground md:text-3xl md:font-light">
            {service.answer}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {/* Named for what it does: "Start a project" is the way to the
                contact section, here as in the navbar. */}
            <Button asChild className="tap gap-2">
              <a href={enquiryHref(site.email, service.name)}>
                Write to me about it
                <ArrowRightIcon />
              </a>
            </Button>
            <Button asChild variant="outline" className="tap bg-transparent">
              <Link href="/#work">See the work</Link>
            </Button>
          </div>
        </div>

        {numbers.length > 0 && (
          <section aria-label="In numbers" className="mt-16 md:mt-20">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-t pt-8 lg:grid-cols-4">
              {numbers.map(({ project, metric }) => (
                <div
                  key={`${project.id}-${metric.label}`}
                  className="flex flex-col-reverse justify-end gap-2"
                >
                  <dt className="max-w-[16rem] text-xs text-muted-foreground">
                    {metric.label}
                    <Link
                      href={`/work/${project.id}`}
                      className="tap mt-1 flex items-center text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      {project.title}
                    </Link>
                  </dt>
                  <dd className="text-4xl font-light tabular-nums text-foreground md:text-5xl">
                    {metric.value}
                    {metric.unit && (
                      <span className="ml-1.5 text-xl font-normal text-muted-foreground">
                        {metric.unit}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section aria-labelledby="covers-title" className="mt-20 md:mt-28">
          <h2 id="covers-title" className="text-3xl font-light">
            {service.coversTitle}
          </h2>
          <dl className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {service.covers.map((item) => (
              <div key={item.title} className="border-t pt-5">
                <dt className="text-xl font-medium text-foreground">
                  {item.title}
                </dt>
                <dd className="mt-2 max-w-xl">{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="steps-title" className="mt-20 md:mt-28">
          <h2 id="steps-title" className="text-3xl font-light">
            {service.stepsTitle}
          </h2>
          {service.stepsIntro && (
            <p className="mt-3 max-w-lg">{service.stepsIntro}</p>
          )}
          <ol className="mt-6 border-t">
            {service.steps.map((step, i) => (
              <li
                key={step.title}
                className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-2 border-b py-6 lg:grid-cols-12 lg:items-baseline lg:gap-x-10"
              >
                <span
                  aria-hidden="true"
                  className="text-xs tabular-nums text-muted-foreground lg:col-span-1"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-medium text-foreground lg:col-span-4">
                  {step.title}
                </h3>
                <p className="col-start-2 max-w-2xl lg:col-span-7 lg:col-start-auto">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="proof-title" className="mt-20 md:mt-28">
          <h2 id="proof-title" className="text-3xl font-light">
            Done before
          </h2>
          {diagrams.length > 0 && (
            <div
              className={
                diagrams.length > 1
                  ? "grid gap-x-10 lg:grid-cols-2"
                  : "max-w-3xl"
              }
            >
              {diagrams.map((item) => (
                <div key={item.key} className="min-w-0">
                  {"latency" in item ? (
                    <LatencyBars latency={item.latency} />
                  ) : (
                    <FigureView figure={item.figure} />
                  )}
                  <p className="mt-3 text-xs text-muted-foreground">
                    From{" "}
                    <Link
                      href={`/work/${item.project.id}`}
                      className="tap inline-flex items-center text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      {item.project.title}
                    </Link>
                  </p>
                </div>
              ))}
            </div>
          )}
          <ul className="mt-10 border-t">
            {proof.map((project) => (
              <li key={project.id} className="border-b">
                <Link
                  href={`/work/${project.id}`}
                  className="group/item grid gap-x-10 gap-y-2 py-6 lg:grid-cols-12 lg:items-baseline"
                >
                  <span className="lg:col-span-5">
                    <span className="block text-xl font-medium text-foreground">
                      {project.title}
                    </span>
                    {project.highlight && (
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {project.highlight}
                      </span>
                    )}
                  </span>
                  <span className="flex items-baseline justify-between gap-6 lg:col-span-7">
                    <span className="max-w-2xl">
                      {project.lead ?? project.summary}
                    </span>
                    <ArrowRightIcon className="shrink-0 -translate-x-1 translate-y-0.5 opacity-40 transition-[opacity,transform] duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100 group-focus-visible/item:translate-x-0 group-focus-visible/item:opacity-100" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="questions-title" className="mt-20 md:mt-28">
          <h2 id="questions-title" className="text-3xl font-light">
            Questions
          </h2>
          <div className="mt-6">
            <Faq items={service.faq} />
          </div>
        </section>

        <Enquire
          className="mt-16"
          line="Planning a project like this?"
          about={service.name}
        />

        <nav aria-labelledby="others-title" className="mt-20 md:mt-28">
          <h2 id="others-title" className="text-xs text-muted-foreground">
            Other ways to work with me
          </h2>
          <ul className="mt-4 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <li key={item.id} className="border-t">
                <Link
                  href={`/services/${item.id}`}
                  className="tap group/item flex items-center justify-between gap-4 py-4 text-foreground"
                >
                  {item.name}
                  <ArrowRightIcon className="shrink-0 -translate-x-1 opacity-40 transition-[opacity,transform] duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100 group-focus-visible/item:translate-x-0 group-focus-visible/item:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
