import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { capabilities } from "@/lib/site-data";
import { SplitHeading, RevealImage } from "./motion-primitives";

/**
 * Horizontal gallery matching the reference site: the strip drifts sideways with
 * scroll while each card's width breathes — narrow at the container's centre,
 * up to 1.5x wider towards the edges.
 */
export function Capabilities() {
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["36rem", "-36rem"]);

  useEffect(() => {
    const parent = ref.current;
    const list = listRef.current;
    if (!parent || !list) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      const parentRect = parent.getBoundingClientRect();
      const parentCenter = parentRect.left + parentRect.width / 2;
      const maxDist = parentRect.width / 2;

      for (const item of Array.from(list.children) as HTMLElement[]) {
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.left + rect.width / 2;
        const normalized = Math.min(Math.abs(itemCenter - parentCenter) / maxDist, 1);
        item.style.setProperty("--scale-factor", String(1 + 0.5 * normalized));
      }
    };

    const requestTick = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    let listening = false;
    const enable = () => {
      if (listening) return;
      listening = true;
      window.addEventListener("scroll", requestTick, { passive: true });
      window.addEventListener("resize", requestTick);
      requestTick();
    };
    const disable = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("scroll", requestTick);
      window.removeEventListener("resize", requestTick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) (entry.isIntersecting ? enable : disable)();
      },
      { threshold: 0, rootMargin: "100px" },
    );
    observer.observe(parent);

    return () => {
      observer.disconnect();
      disable();
    };
  }, []);

  return (
    <section ref={ref} className="overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <SplitHeading
          text="Landscapes that answer to their place, and outlast the brief"
          className="display text-forest mx-auto max-w-[22ch] text-center text-[2.6rem] sm:text-[3.6rem] lg:text-[4.4rem]"
        />
      </div>

      <motion.div
        ref={listRef}
        style={{ x }}
        className="mt-20 flex w-max items-center justify-center gap-3 sm:gap-4 lg:gap-8"
      >
        {capabilities.map((item) => (
          <figure
            key={item.caption}
            style={{ "--scale-factor": 1.5 } as React.CSSProperties}
            className="bg-forest-deep relative flex aspect-[4/5] w-[calc(10rem*var(--scale-factor))] flex-none flex-col justify-end overflow-hidden rounded-[0.2rem] px-4 will-change-[width] sm:aspect-[3/4] sm:w-[calc(12rem*var(--scale-factor))] md:aspect-[2/3] md:w-[calc(14rem*var(--scale-factor))] lg:w-[calc(16rem*var(--scale-factor))]"
          >
            <div className="absolute inset-0 opacity-60">
              <RevealImage
                src={item.src}
                alt={item.caption}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <figcaption className="border-paper/20 text-paper eyebrow relative z-[2] w-full border-t py-4 leading-snug">
              <span className="block max-w-[12rem]">{item.caption}</span>
            </figcaption>
          </figure>
        ))}
      </motion.div>
    </section>
  );
}
