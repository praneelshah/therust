import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { heroSlides, site } from "@/lib/site-data";
import { SplitHeading } from "./motion-primitives";

/** Matches the reference site: a full-bleed slideshow crossfading every 4s. */
const SLIDE_MS = 4000;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.16]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    if (heroSlides.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), SLIDE_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section ref={ref} className="relative h-[105svh] min-h-[720px] overflow-hidden">
      <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0">
        {/* All slides stay mounted and stacked; only the active one is opaque,
            so a crossfade never leaves the section without a visible image. */}
        {heroSlides.map((slide, i) => (
          <motion.img
            key={slide}
            src={slide}
            alt="Landscape projects supplied by The Rusty Shovel Landscape Shop"
            fetchPriority={i === 0 ? "high" : "low"}
            initial={false}
            animate={{ opacity: index === i ? 1 : 0 }}
            transition={{ duration: 1.6, ease: "linear" }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ))}
        <div className="from-forest-deep/70 via-forest-deep/25 to-forest-deep/55 absolute inset-0 bg-gradient-to-b" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-start px-6 pt-36 pb-28 lg:px-8"
      >
        <SplitHeading
          as="h1"
          tone="paper"
          text="Great projects start at The Shovel"
          className="display text-paper max-w-[14ch] text-[13vw] leading-[0.9] sm:text-[12vw] lg:text-[7.6rem]"
        />

        {/* Phone and tablet only — on laptop up the headline carries the hero alone. */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-paper/85 mt-7 max-w-[46ch] text-[0.78rem] leading-[1.9] lg:hidden"
        >
          {site.tagline}. Supplying professional landscape contractors and DIY homeowners in Regina
          since {site.founded} — irrigation, hardscapes, artificial turf, water features, landscape
          rock and everything in between.
        </motion.p>
      </motion.div>

      {/* slide indicators */}
      <div className="absolute bottom-20 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {heroSlides.map((slide, i) => (
          <button
            key={slide}
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              index === i ? "bg-leaf w-8" : "bg-paper/50 w-3 hover:bg-paper/80"
            }`}
          />
        ))}
      </div>

      <div className="bg-background curve-top absolute inset-x-0 bottom-0 h-14" />
    </section>
  );
}
