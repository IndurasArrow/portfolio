"use client";

import { ArrowRightIcon } from "@radix-ui/react-icons";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { domains } from "@/content/profile";
import { projects } from "@/content/work";
import { cn } from "@/lib/utils";
import { GlowCard } from "./glow-card";
import { useOpenProject } from "./viewer";

/**
 * The domains as a list in the page's large light type. Pointing at or
 * selecting one shows its panel (what it covers, the projects in it and the
 * tools behind it) and has the particle swarm draw it above the panel.
 *
 * Every domain's panel is in the page from the start and only the selected
 * one is shown, so what the panels say is there for a search engine, and for
 * anything else that reads the page without running it.
 */
export function DomainExplorer() {
  const open = useOpenProject();
  const [active, setActive] = useState(domains[0]?.id);
  const index = Math.max(
    0,
    domains.findIndex((domain) => domain.id === active),
  );
  const domain = domains[index];
  if (!domain) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div
        role="tablist"
        aria-label="Domains"
        aria-orientation="vertical"
        className="flex flex-col lg:col-span-7"
      >
        {domains.map((item, i) => {
          const selected = item.id === domain.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`domain-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`domain-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onMouseEnter={() => setActive(item.id)}
              onFocus={() => setActive(item.id)}
              onClick={() => setActive(item.id)}
              onKeyDown={(event) => {
                // Arrow keys move through the list, as a tab list should.
                const step =
                  event.key === "ArrowDown"
                    ? 1
                    : event.key === "ArrowUp"
                      ? -1
                      : event.key === "Home"
                        ? -i
                        : event.key === "End"
                          ? domains.length - 1 - i
                          : 0;
                if (step === 0) return;
                event.preventDefault();
                const next = domains[(i + step + domains.length) % domains.length];
                if (next) document.getElementById(`domain-tab-${next.id}`)?.focus();
              }}
              className={cn(
                "group flex cursor-pointer items-baseline gap-3 py-1.5 text-left text-3xl font-light transition-[color,transform] duration-300 ease-out sm:gap-4 sm:text-4xl md:text-5xl md:leading-[1.15]",
                selected
                  ? "text-foreground sm:translate-x-2"
                  : "text-faint hover:text-muted-foreground",
              )}
            >
              <span className="w-6 shrink-0 text-xs font-normal text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.title}
              {item.exploring && (
                <span className="self-center rounded-md border px-1.5 py-0.5 text-xs font-normal text-muted-foreground">
                  Exploring
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="self-start lg:sticky lg:top-24 lg:col-span-5">
        {/* The swarm draws the selected domain here. */}
        <div
          aria-hidden="true"
          data-shape={domain.id}
          data-label={domain.title}
          className="pointer-events-none aspect-[2/1] w-full"
        />
        <GlowCard tilt={0} className="mt-4 p-6 md:p-8">
          {domains.map((item, i) => {
            const related = projects.filter((project) =>
              project.domains.includes(item.id),
            );
            return (
              <div
                key={item.id}
                role="tabpanel"
                id={`domain-panel-${item.id}`}
                aria-labelledby={`domain-tab-${item.id}`}
                hidden={item.id !== domain.id}
                // Coming out of hiding starts the entrance again.
                className="domain-panel fade-up"
              >
                <p className="text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")} /{" "}
                  {String(domains.length).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-2xl font-medium">{item.title}</h3>
                <p className="mt-3">{item.text}</p>

                <p className="mt-7 text-xs text-muted-foreground">Projects</p>
                {related.length > 0 ? (
                  <ul className="mt-2 flex flex-col">
                    {related.map((project) => (
                      <li key={project.id} className="border-b last:border-b-0">
                        <button
                          type="button"
                          onClick={() => open(project.id)}
                          className="group/item flex w-full cursor-pointer items-center justify-between gap-4 py-2.5 text-left transition-colors hover:text-foreground"
                        >
                          <span>{project.title}</span>
                          <ArrowRightIcon className="shrink-0 -translate-x-1 opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2">
                    {item.exploring
                      ? "Something I am learning. No project to show yet."
                      : "In progress. Nothing shipped yet."}
                  </p>
                )}

                <p className="mt-7 text-xs text-muted-foreground">Tools</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.stack.map((tool) => (
                    <li key={tool}>
                      <Badge variant="outline" className="px-2.5 py-1 font-normal">
                        {tool}
                      </Badge>
                    </li>
                  ))}
                </ul>

                {related.length > 0 && (
                  <Button
                    asChild
                    variant="link"
                    className="tap mt-4 h-auto px-0 py-2"
                  >
                    <a href="#work">See them in the work grid</a>
                  </Button>
                )}
              </div>
            );
          })}
        </GlowCard>
      </div>
    </div>
  );
}
