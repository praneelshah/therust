import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { images } from "@/lib/site-data";
import { SplitHeading } from "./motion-primitives";
import { PillCta } from "./Header";

export function SolutionsBand() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "12%"]);

  return (
    <section ref={ref} className="mx-auto max-w-[1440px] px-6 lg:px-8">
      <div className="relative isolate overflow-hidden">
        <motion.img
          style={{ y, scale: 1.15 }}
          src={images.solutions}
          alt="Backyard waterfall and patio built with materials from The Rusty Shovel"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="from-forest-deep/75 to-forest/45 absolute inset-0 bg-gradient-to-b" />

        <div className="relative flex flex-col items-center gap-8 px-6 py-28 text-center lg:py-40">
          <SplitHeading
            as="h3"
            tone="paper"
            text="More than just a supplier"
            className="display text-paper max-w-[24ch] text-[2.8rem] sm:text-[4rem] lg:text-[5.4rem]"
          />
          <p className="text-paper max-w-[56ch] text-[0.95rem] leading-relaxed">
            Planning and installing your own outdoor oasis can be tough. That's where we come in —
            landscape design services, free DIY project quotes, installation resources and
            knowledge, and an expansive stock of all the products you need to do it.
          </p>
          <PillCta label="About the shop" to="/about" />
        </div>
      </div>
    </section>
  );
}
