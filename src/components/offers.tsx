"use client";

import { ArrowRightIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { engage } from "@/content/engage";
import { services } from "@/content/services";
import { projects } from "@/content/work";
import { ProjectLink } from "./project-link";

/**
 * What a client can ask for: each offer in plain words, beside the case
 * study that shows it done. Selecting the case study opens it; the link
 * under each offer leads to the page that says how that kind of work runs.
 */
export function Offers() {
  return (
    <ul className="border-t">
      {engage.offers.map((offer) => {
        const proof = projects.find((project) => project.id === offer.proof);
        const service = services.find((item) => item.offer === offer.id);
        return (
          <li
            key={offer.id}
            className="reveal grid gap-x-10 gap-y-3 border-b py-7 lg:grid-cols-12 lg:items-baseline"
          >
            <h3 className="text-2xl font-normal md:text-3xl md:font-light lg:col-span-4">
              {offer.title}
            </h3>
            <div className="lg:col-span-5">
              <p className="max-w-lg">{offer.text}</p>
              {service && (
                <Link
                  href={`/services/${service.id}`}
                  className="tap group/more mt-2 inline-flex items-center gap-2 text-xs text-foreground"
                >
                  <span className="underline decoration-foreground/30 underline-offset-4 transition-colors group-hover/more:decoration-foreground">
                    {service.name}
                  </span>
                  <ArrowRightIcon className="shrink-0 opacity-60 transition-transform duration-300 group-hover/more:translate-x-0.5" />
                </Link>
              )}
            </div>
            {proof && (
              <ProjectLink
                id={proof.id}
                className="tap group/item flex cursor-pointer items-center justify-between gap-4 text-left lg:col-span-3"
              >
                <span className="min-w-0">
                  <span className="block text-xs text-muted-foreground">
                    Done before
                  </span>
                  <span className="block text-foreground">{proof.title}</span>
                  {proof.highlight && (
                    <span className="block text-xs text-muted-foreground">
                      {proof.highlight}
                    </span>
                  )}
                </span>
                <ArrowRightIcon className="shrink-0 -translate-x-1 opacity-40 transition-[opacity,transform] duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100 group-focus-visible/item:translate-x-0 group-focus-visible/item:opacity-100" />
              </ProjectLink>
            )}
          </li>
        );
      })}
    </ul>
  );
}
