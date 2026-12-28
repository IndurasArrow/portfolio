"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Shows its children on every page except those whose address starts with
 * `than`: for what would only repeat, there, something the page itself says.
 */
export function Elsewhere({
  than,
  children,
}: {
  than: string;
  children: ReactNode;
}) {
  return usePathname().startsWith(than) ? null : children;
}
