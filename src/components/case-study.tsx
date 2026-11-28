"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { domains } from "@/content/profile";
import { projects } from "@/content/work";
import { cn } from "@/lib/utils";
import { Detail, Study } from "./viewer";

const domainTitle = (id: string) =>
  domains.find((domain) => domain.id === id)?.title ?? id;

/**
 * A case study as a whole page: the same content the viewer shows, with a
 * way back to the rest of the work and on to the neighbouring projects.
 */
export function CaseStudy({ id }: { id: string }) {
  const index = projects.findIndex((project) => project.id === id);
  const project = projects[index];
  if (!project) return null;
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const width = project.study ? "max-w-7xl" : "max-w-3xl";

  return (
    <main id="main" className="mt-24 flex w-full flex-col items-center pb-16">
      <div className={cn("relative w-full px-4", width)}>
        {/* The swarm draws the project's first domain beside the title. */}
        <div
          aria-hidden="true"
          data-shape={project.domains[0]}
          data-label={project.title}
          className="pointer-events-none absolute right-4 top-0 hidden h-36 w-36 lg:block"
        />
        <Link
          href="/#work"
          className="tap inline-flex items-center gap-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeftIcon />
          All work
        </Link>
        {/* Kept clear of the swarm's stage on wide screens. */}
        <div className="lg:pr-40">
          <p className="mt-6 text-sm text-muted-foreground">
            {project.domains.map(domainTitle).join(", ")}
          </p>
          <h1 className="mt-1 text-4xl font-light tracking-tight md:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            {project.summary}
          </p>
        </div>
      </div>

      <div className="mt-6 w-full">
        {project.study ? <Study project={project} /> : <Detail project={project} />}
      </div>

      <nav
        aria-label="More work"
        className={cn("grid w-full gap-4 px-4 sm:grid-cols-2", width)}
      >
        {[
          { item: previous, label: "Previous", icon: <ArrowLeftIcon /> },
          { item: next, label: "Next", icon: <ArrowRightIcon /> },
        ].map(
          ({ item, label, icon }, i) =>
            item && (
              <Link
                key={label}
                href={`/work/${item.id}`}
                className={cn(
                  "group flex flex-col gap-1 rounded-xl border p-5 transition-colors hover:border-foreground/40",
                  i === 1 && "sm:items-end sm:text-right",
                )}
              >
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  {i === 0 && icon}
                  {label}
                  {i === 1 && icon}
                </span>
                <span className="text-lg">{item.title}</span>
              </Link>
            ),
        )}
      </nav>
    </main>
  );
}
