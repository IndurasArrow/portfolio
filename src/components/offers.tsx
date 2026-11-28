"use client";

import { ArrowRightIcon } from "@radix-ui/react-icons";
import { engage } from "@/content/engage";
import { projects } from "@/content/work";
import { useOpenProject } from "./viewer";

/**
 * What a client can ask for: each offer in plain words, beside the case
 * study that shows it done. Selecting the case study opens it.
 */
export function Offers() {
  const open = useOpenProject();
  return (
    <ul className="border-t">
      {engage.offers.map((offer) => {
        const proof = projects.find((project) => project.id === offer.proof);
        return (
          <li
            key={offer.id}
            className="reveal grid gap-x-10 gap-y-3 border-b py-7 lg:grid-cols-12 lg:items-baseline"
          >
            <h3 className="text-2xl font-light tracking-tight md:text-3xl lg:col-span-4">
              {offer.title}
            </h3>
            <p className="max-w-xl leading-relaxed text-muted-foreground lg:col-span-5">
              {offer.text}
            </p>
            {proof && (
              <button
                type="button"
                onClick={() => open(proof.id)}
                className="tap group/item flex cursor-pointer items-center justify-between gap-4 text-left lg:col-span-3"
              >
                <span className="min-w-0">
                  <span className="block text-sm text-muted-foreground">
                    Done before
                  </span>
                  <span className="block">{proof.title}</span>
                  {proof.highlight && (
                    <span className="block text-sm text-muted-foreground">
                      {proof.highlight}
                    </span>
                  )}
                </span>
                <ArrowRightIcon className="shrink-0 -translate-x-1 opacity-40 transition-[opacity,transform] duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100 group-focus-visible/item:translate-x-0 group-focus-visible/item:opacity-100" />
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
