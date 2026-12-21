"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useOpenProject } from "./viewer";

/**
 * A link to a case study's own page that opens the viewer instead when it is
 * selected in the ordinary way. A search engine, a new tab and a visitor
 * without JavaScript all get the page; everyone else stays where they are.
 */
export function ProjectLink({
  id,
  ...props
}: { id: string } & Omit<ComponentProps<typeof Link>, "href" | "onClick">) {
  const open = useOpenProject();
  return (
    <Link
      href={`/work/${id}`}
      prefetch={false}
      onClick={(event) => {
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        open(id);
      }}
      {...props}
    />
  );
}
