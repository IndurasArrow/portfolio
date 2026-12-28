"use client";

import {
  ArrowTopRightIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Link2Icon,
  ZoomInIcon,
  ZoomOutIcon,
} from "@radix-ui/react-icons";
import Image from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { domains } from "@/content/profile";
import { projects, type Latency, type Project } from "@/content/work";
import { cn } from "@/lib/utils";
import { Enquire } from "./enquire";
import { FigureView } from "./figures";
import { GlowCard } from "./glow-card";
import { ProjectVisual } from "./project-visual";
import { Tablet } from "./tablet";

const ViewerContext = createContext<(id: string) => void>(() => {});

/** Opens a project in the full-screen viewer. */
export const useOpenProject = () => useContext(ViewerContext);

const domainTitle = (id: string) =>
  domains.find((domain) => domain.id === id)?.title ?? id;

/** A project's visual on its card in the work grid, if it is on screen. */
function cardVisual(id: string | null) {
  if (!id) return null;
  const card = document.querySelector<HTMLElement>(
    `[data-project-visual="${id}"]`,
  );
  if (!card) return null;
  const rect = card.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight ? card : null;
}

/**
 * Opens or closes the viewer as a view transition, where the browser has
 * them: the project's visual on its card and the visual in the viewer are
 * treated as one element, so it grows out of the card and shrinks back into
 * it. Elsewhere, and with reduced motion, the change is simply made.
 */
function transition(id: string | null, opening: boolean, change: () => void) {
  if (
    !document.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    change();
    return;
  }
  // Only one element may carry the name at a time: the card before opening
  // and after closing, the viewer's own visual (in CSS) while it is open.
  const card = cardVisual(id);
  if (card && opening) card.style.viewTransitionName = "project-visual";
  const running = document.startViewTransition(() => {
    flushSync(change);
    if (card) card.style.viewTransitionName = opening ? "" : "project-visual";
  });
  running.finished.finally(() => {
    if (card) card.style.viewTransitionName = "";
  });
}

/**
 * While a project is open its id is in the address (`?project=crm`), so the
 * browser's Back button closes the viewer and a copied address opens it
 * again. Each project also has a page of its own at `/work/<id>`, which is
 * the link the viewer's "Copy link" gives out.
 */
const PARAM = "project";

function addressFor(id: string | null) {
  const url = new URL(window.location.href);
  if (id) url.searchParams.set(PARAM, id);
  else url.searchParams.delete(PARAM);
  return `${url.pathname}${url.search}${url.hash}`;
}

function projectInAddress() {
  const id = new URLSearchParams(window.location.search).get(PARAM);
  return projects.some((project) => project.id === id) ? id : null;
}

/** Whether the arrow keys would scroll something sideways from here. */
function scrollsSideways(from: EventTarget | null) {
  for (
    let el = from instanceof Element ? from : null;
    el && el !== document.body;
    el = el.parentElement
  ) {
    if (el.scrollWidth > el.clientWidth + 1) {
      const overflow = getComputedStyle(el).overflowX;
      if (overflow === "auto" || overflow === "scroll") return true;
    }
  }
  return false;
}

export function ViewerProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  /** Whether opening the viewer added an entry to the browser's history. */
  const pushed = useRef(false);
  /** Whether the viewer closed because the visitor went somewhere else. */
  const left = useRef(false);

  // Back and Forward, and arriving on an address with a project in it.
  useEffect(() => {
    const follow = () => setId(projectInAddress());
    follow();
    window.addEventListener("popstate", follow);
    return () => window.removeEventListener("popstate", follow);
  }, []);

  const open = useCallback((next: string) => {
    opener.current = document.activeElement as HTMLElement | null;
    transition(next, true, () => setId(next));
    window.history.pushState(null, "", addressFor(next));
    pushed.current = true;
  }, []);

  /**
   * `staying` is for when the address has already moved on (a link to a
   * section was followed): the viewer closes where it is, without going back.
   */
  const close = useCallback(
    (staying = false) => {
      left.current = staying;
      transition(id, false, () => setId(null));
      if (pushed.current && !staying) window.history.back();
      else window.history.replaceState(null, "", addressFor(null));
      pushed.current = false;
    },
    [id],
  );

  const step = useCallback(
    (by: number) => {
      const index = projects.findIndex((project) => project.id === id);
      const next = projects[(index + by + projects.length) % projects.length];
      if (index < 0 || !next) return;
      setId(next.id);
      window.history.replaceState(null, "", addressFor(next.id));
    },
    [id],
  );

  const isOpen = id !== null;

  // While the viewer is open the page behind it is out of reach and does not
  // scroll. On closing, the visitor is put back exactly where they were: the
  // same place on the page, with focus on the card they opened.
  useEffect(() => {
    if (!isOpen) return;
    // The page and its footer; the navbar stays in reach above the viewer.
    const behind = ["main", "site-footer"].flatMap(
      (name) => document.getElementById(name) ?? [],
    );
    const from = opener.current;
    const top = window.scrollY;
    const width = window.innerWidth;
    const restore = () => {
      // A turned phone or a resized window lays the page out afresh, and the
      // old position would then be a different place on it.
      if (window.innerWidth === width && Math.abs(window.scrollY - top) > 1) {
        window.scrollTo({ top, left: 0, behavior: "instant" });
      }
      // Only from nowhere: focus the visitor has put somewhere is theirs.
      const focused = document.activeElement;
      if (from?.isConnected && (!focused || focused === document.body)) {
        from.focus({ preventScroll: true });
      }
    };
    left.current = false;
    document.body.style.overflow = "hidden";
    behind.forEach((el) => el.setAttribute("inert", ""));
    // Tells the particle swarm it is covered, so it stops drawing.
    document.documentElement.dataset.viewer = "open";

    // Going back to an address that names a section (/#work) makes the
    // browser treat it as a visit to that section: it jumps to the top of it
    // and takes focus away. Both are undone here, now and again once the
    // browser has had its turn. The step back can come just after the viewer
    // has gone, so this outlives the cleanup by a moment.
    const onPop = () => {
      if (projectInAddress() !== null || left.current) return;
      window.removeEventListener("popstate", onPop);
      restore();
      requestAnimationFrame(restore);
    };
    window.addEventListener("popstate", onPop);

    return () => {
      document.body.style.overflow = "";
      behind.forEach((el) => el.removeAttribute("inert"));
      delete document.documentElement.dataset.viewer;
      window.setTimeout(
        () => window.removeEventListener("popstate", onPop),
        1000,
      );
      // Focus can only go back once the page is within reach again. Not when
      // the visitor left for a section: focus belongs with where they went.
      if (!left.current) restore();
      opener.current = null;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      // A menu open above the viewer has already taken the key.
      if (event.defaultPrevented) return;
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      // With a modifier the arrows are the browser's (Alt+Left goes back),
      // and in a zoomed document they scroll it.
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (scrollsSideways(event.target)) return;
      step(event.key === "ArrowRight" ? 1 : -1);
    };
    // Following a link to a section while the viewer is open closes it.
    const onHash = () => close(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
    };
  }, [isOpen, close, step]);

  const project = projects.find((item) => item.id === id);

  return (
    <ViewerContext.Provider value={open}>
      {children}
      {project && (
        <Viewer project={project} onClose={() => close()} onStep={step} />
      )}
    </ViewerContext.Provider>
  );
}

function Viewer({
  project,
  onClose,
  onStep,
}: {
  project: Project;
  onClose: () => void;
  onStep: (by: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const region = useRef<HTMLDivElement>(null);
  const index = projects.findIndex((item) => item.id === project.id);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  // Each project has a scrolling area of its own. Stepping to the next one
  // with the arrow keys while focus was in the old area would leave focus
  // nowhere; it goes to the new area, which also reads out the project.
  useEffect(() => {
    const focused = document.activeElement;
    if (focused && focused !== document.body) return;
    region.current?.focus({ preventScroll: true });
  }, [project.id]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  // The link given out is the project's own page, which stands by itself.
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/work/${project.id}`,
      );
      setCopied(true);
    } catch {
      // Clipboard access denied: the address bar still has a working link.
    }
  }

  return (
    // Not `aria-modal`: the navbar stays in reach above the viewer (a link to
    // a section closes it), so the rest of the page is not all out of bounds.
    // The page itself is, and is marked `inert` while this is open.
    <div
      role="dialog"
      aria-labelledby="viewer-title"
      data-lenis-prevent
      className="viewer fixed left-0 top-0 z-40 h-full w-full bg-background"
    >
      <div className="mt-20 flex h-[calc(100dvh-5rem)] w-full flex-col">
        <div
          className={cn(
            "mx-auto mb-2 flex w-full flex-wrap items-end justify-between gap-x-4 gap-y-3 px-4 pt-3",
            // A design study is laid out wider than a written case study.
            project.study ? "max-w-7xl" : "max-w-3xl",
          )}
        >
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
              <span className="mx-2">·</span>
              {project.domains.map(domainTitle).join(", ")}
            </p>
            <h2 id="viewer-title" className="text-2xl font-medium">
              {project.title}
            </h2>
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <Button variant="outline" className="tap gap-2" onClick={copyLink}>
              {copied ? <CheckIcon /> : <Link2Icon />}
              <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="tap"
              aria-label="Previous project"
              onClick={() => onStep(-1)}
            >
              <ChevronLeftIcon />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="tap"
              aria-label="Next project"
              onClick={() => onStep(1)}
            >
              <ChevronRightIcon />
            </Button>
            <Button
              ref={closeRef}
              variant="outline"
              className="tap"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>

        {/* The scrolling area can be focused, so it scrolls from the keyboard. */}
        {project.study ? (
          <div
            key={project.id}
            ref={region}
            tabIndex={0}
            role="region"
            aria-label={`${project.title}: design study`}
            className="flex-1 overflow-y-auto lg:overflow-hidden"
          >
            <Study project={project} contained />
          </div>
        ) : (
          <div
            key={project.id}
            ref={region}
            tabIndex={0}
            role="region"
            aria-label={`${project.title}: case study`}
            className="flex-1 overflow-y-auto"
          >
            <Detail project={project} level={3} />
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * A design study: what it is on the left (the cover on a tablet, the brief,
 * what the document shows), and the document itself to read on the right.
 * `contained` is for the viewer, where the two sides scroll separately
 * inside the screen; on a page of its own the study simply flows.
 */
export function Study({
  project,
  contained = false,
}: {
  project: Project;
  contained?: boolean;
}) {
  const study = project.study;
  const [zoomed, setZoomed] = useState(false);
  if (!study) return null;
  // In the viewer the project's title is already an h2.
  const Heading = contained ? "h3" : "h2";

  return (
    <div
      className={cn(
        "mx-auto grid w-full max-w-7xl gap-6 px-4 pb-6 pt-2 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-8",
        contained && "lg:h-full",
      )}
    >
      <div
        className={cn(
          "fade-up",
          contained
            ? "lg:overflow-y-auto lg:pb-2 lg:pr-2"
            : "lg:sticky lg:top-28 lg:self-start",
        )}
      >
        <GlowCard tilt={2.5} className="p-1">
          <div className="viewer-visual visual relative aspect-video w-full overflow-hidden rounded-lg">
            {project.image && <Tablet image={project.image} />}
          </div>
        </GlowCard>

        <p className="mt-6 text-2xl leading-snug text-foreground">
          {study.tagline}
        </p>
        <p className="mt-3">{study.brief}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Focus">
          {study.focus.map((item) => (
            <li key={item}>
              <Badge variant="outline" className="px-2.5 py-1 font-normal">
                {item}
              </Badge>
            </li>
          ))}
        </ul>

        {study.screens && (
          <>
            <Heading className="mt-8 text-xs text-muted-foreground">
              In the document, in order
            </Heading>
            <ol className="mt-2 border-t">
              {study.screens.map((screen, i) => (
                <li key={screen} className="flex items-baseline gap-4 border-b py-2.5">
                  <span className="w-4 shrink-0 text-xs tabular-nums text-muted-foreground">
                    {i + 1}
                  </span>
                  <span>{screen}</span>
                </li>
              ))}
            </ol>
          </>
        )}

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-5">
          <div>
            <dt className="text-xs text-muted-foreground">Kind</dt>
            <dd className="mt-1">Product-design study</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">From</dt>
            <dd className="mt-1">B.Des, UX and UI</dd>
          </div>
        </dl>

        <Enquire
          line="Need design and engineering from one person?"
          about={project.title}
          className="mt-8"
        />
      </div>

      {/* The document. It scrolls sideways when zoomed, and can be focused
          so it scrolls from the keyboard. */}
      <div
        tabIndex={0}
        role="region"
        aria-label={`${project.title}: the study document`}
        className={cn(
          "relative self-start overflow-x-auto rounded-2xl border bg-card",
          contained && "lg:max-h-full lg:overflow-y-auto",
        )}
      >
        <div className="sticky left-0 top-0 z-10 flex justify-end gap-2 p-2">
          <Button
            variant="outline"
            size="sm"
            className="tap gap-1.5 bg-background/80 backdrop-blur"
            aria-pressed={zoomed}
            onClick={() => setZoomed((value) => !value)}
          >
            {zoomed ? <ZoomOutIcon /> : <ZoomInIcon />}
            {zoomed ? "Fit to width" : "Zoom in"}
          </Button>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="tap gap-1.5 bg-background/80 backdrop-blur"
          >
            <a href={study.document.src} target="_blank" rel="noreferrer">
              Full size
              <ArrowTopRightIcon />
            </a>
          </Button>
        </div>
        {/* Already sized and compressed for this, so it is served as it is. */}
        <Image
          src={study.document}
          alt={`${project.title}, the design study. ${
            study.screens ? `It shows, in order: ${study.screens.join("; ")}.` : study.brief
          }`}
          unoptimized
          className={cn(
            // On a wide screen the buttons sit over the document's empty top
            // corner. On a narrow one they would cover its title, so there
            // they keep a row of their own above it.
            "block h-auto lg:-mt-14",
            zoomed ? "w-[220%] max-w-none" : "w-full",
          )}
        />
      </div>
    </div>
  );
}

/**
 * A written case study. `level` is the heading level of its sections: 2 on a
 * page of its own, under the title; 3 in the viewer, where the title is an
 * h2. The sections read plainly by eye already, so their headings are for
 * the outline only: for a screen reader's list of headings, and for anything
 * that reads the page as text.
 */
export function Detail({
  project,
  level = 2,
}: {
  project: Project;
  level?: 2 | 3;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  const numbers =
    project.metrics || project.latency || (project.figures?.length ?? 0) > 0;

  return (
    <article className="fade-up mx-auto w-full max-w-3xl px-4 pb-24 pt-4">
      {project.visual && (
        <Card className="rounded-2xl p-1 shadow-none">
          <div className="viewer-visual relative aspect-video w-full overflow-hidden rounded-xl">
            <ProjectVisual name={project.visual} />
          </div>
        </Card>
      )}

      <p className="mt-6 text-xs text-muted-foreground">
        {project.period}
        {project.role && (
          <>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            {project.role}
          </>
        )}
      </p>
      {project.lead && (
        <p className="mt-2 text-xl leading-normal text-foreground md:text-2xl md:leading-normal">
          {project.lead}
        </p>
      )}

      {numbers && <Heading className="sr-only">In numbers</Heading>}
      {project.metrics && (
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t pt-8">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-xs text-muted-foreground">{metric.label}</dt>
              <dd className="text-3xl font-light text-foreground sm:text-4xl md:text-5xl">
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
      )}

      {project.latency && <LatencyBars latency={project.latency} />}

      {project.figures?.map((figure) => (
        <FigureView key={figure.title} figure={figure} />
      ))}

      {project.points && <Heading className="sr-only">The work</Heading>}
      {project.points && (
        <dl className="mt-10 border-t">
          {project.points.map((point) => (
            <div
              key={point.tag}
              className="grid gap-x-6 gap-y-1 border-b py-4 sm:grid-cols-[7.5rem_1fr] sm:items-baseline"
            >
              <dt className="text-xs text-muted-foreground">{point.tag}</dt>
              <dd>{point.text}</dd>
            </div>
          ))}
        </dl>
      )}

      {project.stack && <Heading className="sr-only">Built with</Heading>}
      {project.stack && (
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Stack">
          {project.stack.map((item) => (
            <li key={item}>
              <Badge variant="outline" className="px-3 py-1 font-normal">
                {item}
              </Badge>
            </li>
          ))}
        </ul>
      )}

      {project.link && (
        <Button asChild variant="outline" className="mt-8 gap-2">
          <a href={project.link.href} target="_blank" rel="noreferrer">
            {project.link.label}
            <ArrowTopRightIcon />
          </a>
        </Button>
      )}

      <Enquire about={project.title} className="mt-14" />
    </article>
  );
}

/** Before and after on one axis, in seconds. */
export function LatencyBars({ latency }: { latency: Latency }) {
  const { before, after, max } = latency;
  const at = (value: number) => `${(value / max) * 100}%`;
  const summary =
    `${latency.title}. Before: ${before.low} to ${before.high} seconds. ` +
    `After: median ${after.median} seconds, 90th percentile ${after.p90} seconds.`;

  return (
    <figure className="mt-10 rounded-xl border p-5 md:p-6">
      <figcaption className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="font-medium text-foreground">{latency.title}</span>
        <span className="text-xs text-muted-foreground">Seconds, lower is better</span>
      </figcaption>
      <div role="img" aria-label={summary} className="space-y-5">
        <div>
          <div className="mb-2 flex items-baseline justify-between text-xs">
            <span className="text-muted-foreground">Before</span>
            <span className="text-xl font-medium tabular-nums text-foreground">
              {before.low}–{before.high} s
            </span>
          </div>
          <div className="relative h-3">
            <span
              className="absolute inset-y-0 left-0 rounded-r bg-foreground/15"
              style={{ width: at(before.high) }}
            />
            <span
              className="absolute inset-y-0 left-0 rounded-r bg-foreground/35"
              style={{ width: at(before.low) }}
            />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{before.note}</p>
        </div>
        <div>
          <div className="mb-2 flex items-baseline justify-between text-xs">
            <span className="text-muted-foreground">After</span>
            <span className="text-xl font-medium tabular-nums text-foreground">
              {after.median} s
            </span>
          </div>
          <div className="relative h-3">
            <span
              className="absolute inset-y-0 left-0 rounded-r bg-foreground"
              style={{ width: at(after.median) }}
            />
            <span
              className="absolute -inset-y-1 w-px bg-foreground"
              style={{ left: at(after.p90) }}
            />
            <span
              className="absolute top-1/2 -translate-y-1/2 pl-2 text-xs text-muted-foreground"
              style={{ left: at(after.p90) }}
            >
              p90 {after.p90} s
            </span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{after.note}</p>
        </div>
      </div>
    </figure>
  );
}
