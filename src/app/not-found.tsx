import { ArrowRightIcon } from "@radix-ui/react-icons";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-[100svh] w-11/12 max-w-7xl flex-col justify-end pb-16 pt-28"
    >
      {/* The swarm draws the number in the room above the words: across the
          width and resting on them on a narrow screen, filling the room on a
          wide one. Where it cannot run, the number stays as text. */}
      <div className="relative min-h-40 flex-1">
        <p
          data-shape="text:404"
          data-label="Page not found"
          className="absolute bottom-0 right-0 flex aspect-[2/1] max-h-full w-full items-center justify-center lg:inset-y-0 lg:w-auto lg:max-w-full"
        >
          <span className="stage-fallback text-7xl font-light !tracking-tighter text-foreground sm:text-8xl lg:text-11xl">
            404
          </span>
        </p>
      </div>
      <h1 className="mt-4 text-hero font-normal">Not here</h1>
      <p className="mt-6 max-w-md">
        There is nothing at this address. The work, the services and a way to
        reach me are all on the home page.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild className="tap gap-2">
          <Link href="/">
            Go to the home page
            <ArrowRightIcon />
          </Link>
        </Button>
        <Button asChild variant="outline" className="tap bg-transparent">
          <Link href="/#work">See the work</Link>
        </Button>
        <Button asChild variant="outline" className="tap bg-transparent">
          <Link href="/#contact">Start a project</Link>
        </Button>
      </div>
    </main>
  );
}
