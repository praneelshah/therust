import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { images } from "@/lib/site-data";
import { PillCta } from "./Header";

export function CtaBand() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);

  return (
    <section id="contact" ref={ref} className="mx-auto max-w-[1440px] px-6 pb-24 lg:px-8 lg:pb-32">
      <div className="relative isolate overflow-hidden">
        <motion.img
          style={{ y, scale: 1.2 }}
          src={images.cta}
          alt="Coastal resort landscape by Francis Landscapes in Abu Dhabi"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="bg-forest-deep/70 absolute inset-0" />

        <div className="relative flex flex-col items-start justify-between gap-8 px-8 py-14 lg:flex-row lg:items-center lg:px-14">
          <motion.h3
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="display text-paper max-w-[22ch] text-[2rem] lg:text-[3.1rem]"
          >
            Let's talk about your site
          </motion.h3>
          <PillCta label="Contact the studio" tone="paper" />
        </div>
      </div>
    </section>
  );
}
