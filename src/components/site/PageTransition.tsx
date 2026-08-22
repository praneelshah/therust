import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Three stacked panels that sweep up over the page on navigation, matching the
 * reference site's `transition-block is-1/is-2/is-3` wipe. Each panel is a step
 * of the brand green and lags the one beneath it, so the wipe reads as layered
 * rather than a single curtain.
 */
const PANELS = ["bg-leaf", "bg-forest", "bg-forest-deep"];
const COVER_MS = 620;

export function PageTransition() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [covering, setCovering] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    // Don't wipe on first paint — only on an actual navigation.
    if (first.current) {
      first.current = false;
      return;
    }
    setCovering(true);
    const id = setTimeout(() => setCovering(false), COVER_MS);
    return () => clearTimeout(id);
  }, [pathname]);

  return (
    <AnimatePresence>
      {covering ? (
        <div className="pointer-events-none fixed inset-0 z-[200]" aria-hidden="true">
          {PANELS.map((tone, i) => (
            <motion.div
              key={tone}
              className={`absolute inset-x-0 top-[-5%] h-[110%] origin-bottom ${tone}`}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0, originY: 0 }}
              transition={{
                duration: 0.55,
                delay: i * 0.07,
                ease: [0.76, 0, 0.24, 1],
              }}
            />
          ))}
        </div>
      ) : null}
    </AnimatePresence>
  );
}

/**
 * Lenis smooth scrolling, as used on the reference site. Falls back to native
 * scrolling if the user prefers reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let frame = 0;
    let cancelled = false;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  return null;
}
