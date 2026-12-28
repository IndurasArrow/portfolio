"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Readout } from "@/lib/swarm";

/** Whether the page has a stage (`data-shape`) with a size to draw on. */
function hasVisibleStage() {
  for (const stage of document.querySelectorAll<HTMLElement>("[data-shape]")) {
    const rect = stage.getBoundingClientRect();
    if (rect.width >= 2 && rect.height >= 2) return true;
  }
  return false;
}

/**
 * The particle swarm behind the page, and the small readout that names the
 * form it is in. The engine and three.js are loaded after the page is
 * interactive, so they never hold up the first paint.
 *
 * They are only loaded where there is something to draw. A page whose only
 * stage is hidden at this width (the service and case-study pages below the
 * `lg` breakpoint) never downloads them; if the window is widened, or the
 * visitor moves on to a page with a stage, they are loaded then.
 *
 * Where the browser has neither WebGPU nor WebGL 2 nothing is drawn and the
 * page reads as it does without it: the headline figures stay as text (see
 * `.stage-fallback` in globals.css).
 *
 * Add `?renderer=webgl` to the address to run the WebGL 2 fallback on a
 * browser that has WebGPU.
 */
export default function Swarm() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [readout, setReadout] = useState<Readout | null>(null);
  const pathname = usePathname();
  /** Starts the engine, if it has not started and a stage has appeared. */
  const look = useRef(() => {});

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let cancelled = false;
    let started = false;
    let destroy = () => {};

    const start = async () => {
      document.documentElement.dataset.scene = "loading";
      try {
        const [{ createSwarm }] = await Promise.all([
          import("@/lib/swarm"),
          // The figures are drawn in the page's typeface, so wait for it.
          document.fonts.ready,
        ]);
        if (cancelled) return;
        const swarm = await createSwarm(el, {
          reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches,
          font: getComputedStyle(document.body).fontFamily,
          forceWebGL:
            new URLSearchParams(window.location.search).get("renderer") ===
            "webgl",
          onReadout: setReadout,
        });
        if (cancelled) {
          swarm.destroy();
          return;
        }
        destroy = swarm.destroy;
        document.documentElement.dataset.scene = "on";
      } catch {
        // No usable GPU here, or the engine did not download. The page is
        // complete without the swarm.
        if (!cancelled) document.documentElement.dataset.scene = "off";
      }
    };

    const check = () => {
      if (started || cancelled || !hasVisibleStage()) return;
      started = true;
      window.removeEventListener("resize", check);
      void start();
    };
    look.current = check;
    window.addEventListener("resize", check, { passive: true });
    check();

    return () => {
      cancelled = true;
      window.removeEventListener("resize", check);
      destroy();
      delete document.documentElement.dataset.scene;
    };
  }, []);

  // A new page may have a stage where the last one had none.
  useEffect(() => {
    look.current();
  }, [pathname]);

  return (
    <div aria-hidden="true">
      <canvas ref={canvas} className="swarm" />
      {readout && (
        <p className="swarm-readout">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          {readout.count.toLocaleString("en-US")} points
          <span className="opacity-40">/</span>
          {readout.backend}
          {readout.label && (
            <>
              <span className="opacity-40">/</span>
              {readout.label}
            </>
          )}
        </p>
      )}
    </div>
  );
}
