"use client";

import { DownloadIcon, MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { nav, site } from "@/content/site";
import { motion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  // Section links are in-page on the home page and lead back to it elsewhere.
  const home = pathname === "/" ? "" : "/";
  // The section under the navbar, with the page it was seen on: a section of
  // the page before says nothing about this one.
  const [seen, setSeen] = useState<{ path: string; id: string | null }>({
    path: "",
    id: null,
  });
  // A service or a case study has a page of its own; there, the section it
  // is listed under on the home page is the one marked.
  const active = pathname.startsWith("/services/")
    ? "services"
    : pathname.startsWith("/work/")
      ? "work"
      : seen.path === pathname
        ? seen.id
        : null;
  const [pill, setPill] = useState<{ left: number; width: number } | null>(
    null,
  );
  const listRef = useRef<HTMLDivElement>(null);
  const paused = useSyncExternalStore(
    motion.subscribe,
    motion.paused,
    motion.pausedOnServer,
  );

  // Pick up "Pause animations" from an earlier visit.
  useEffect(() => motion.restore(), []);

  // Which section is under the navbar right now. The sections are looked up
  // again on every page: coming back to the home page from another one, they
  // are new elements, and an observer of the old ones would see nothing.
  useEffect(() => {
    const ids = nav.map((item) => item.id);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setSeen({
          path: pathname,
          id: [...ids].reverse().find((id) => visible.has(id)) ?? null,
        });
      },
      { rootMargin: "-25% 0px -70% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  // Slide the highlight under the active link.
  useIsoLayoutEffect(() => {
    const measure = () => {
      const link = listRef.current?.querySelector<HTMLElement>(
        `[data-nav="${active}"]`,
      );
      setPill(
        link && link.offsetParent !== null
          ? { left: link.offsetLeft, width: link.offsetWidth }
          : null,
      );
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  return (
    <header className="navbar fixed top-4 z-50 flex w-full justify-center">
      <Card className="navbar-bar relative z-20 flex max-h-12 w-11/12 max-w-[83rem] sm:w-[calc(91.666667%+3rem)] items-center justify-between bg-card/70 px-3 py-6 shadow-none backdrop-blur-xl backdrop-saturate-150 sm:pl-6 sm:pr-4">
        {/* The words on screen are part of the link's name, so it can be
            asked for by voice as it reads. */}
        <a
          href={home || "#top"}
          className="tap inline-flex cursor-pointer items-center py-2 pl-1.5 pr-1.5 text-xs font-medium text-foreground sm:pl-0"
        >
          <span className="hidden md:block">
            {site.name}
            <span className="sr-only">, back to top</span>
          </span>
          <span className="block md:hidden">
            {site.initials}
            <span className="sr-only">, {site.name}, back to top</span>
          </span>
        </a>

        <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
          <nav aria-label="Sections">
            <div ref={listRef} className="relative flex items-center">
              {pill && (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 h-8 -translate-y-1/2 rounded-md bg-accent transition-[left,width] duration-300 ease-out"
                  style={{ left: pill.left, width: pill.width }}
                />
              )}
              {nav.map((item) => (
                <a
                  key={item.id}
                  href={`${home}#${item.id}`}
                  data-nav={item.id}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cn(
                    "tap relative inline-flex items-center justify-center rounded-md px-1.5 py-1.5 text-xs transition-colors min-[360px]:px-2 sm:px-2.5 md:px-3",
                    active === item.id
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                    // The full list needs a wide bar; narrower ones keep the
                  // three that matter most, beside "Start a project".
                  !item.mobile && "hidden lg:inline-flex",
                  )}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          <Button asChild size="sm" className="tap hidden h-9 md:inline-flex">
            <a href={`${home}#contact`}>Start a project</a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="tap hidden h-9 gap-1.5 bg-transparent xl:inline-flex"
          >
            <a href={site.cv} download aria-label="Download CV">
              <DownloadIcon />
              CV
            </a>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="tap bg-transparent">
                <SunIcon className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
                <MoonIcon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Display: theme and animation</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-44">
              <DropdownMenuLabel className="font-normal text-muted-foreground">
                Theme
              </DropdownMenuLabel>
              {/* One of three, so the one in use is marked. */}
              <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
                <DropdownMenuRadioItem value="light" className="tap">
                  Light
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="dark" className="tap">
                  Dark
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="system" className="tap">
                  System
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
              <DropdownMenuSeparator />
              {/* Stops everything that moves by itself: the particle swarm,
                  the cycling phrase, the marquees and the looping diagrams. */}
              <DropdownMenuCheckboxItem
                checked={paused}
                onCheckedChange={(checked) => motion.set(checked === true)}
                className="tap"
              >
                Pause animations
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <span className="nav-progress" aria-hidden="true" />
      </Card>
    </header>
  );
}
