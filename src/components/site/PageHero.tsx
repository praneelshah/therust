import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { SplitHeading } from "./motion-primitives";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Same parallax split as the home hero: the plate drifts and grows while the
  // copy rises faster and fades out ahead of it.
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "34%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="bg-forest-deep relative isolate overflow-hidden">
      <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0">
        <motion.img
          src={image}
          alt=""
          aria-hidden="true"
          initial={{ scale: 1.18, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="bg-forest-deep/72 absolute inset-0" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative mx-auto max-w-[1440px] px-6 pt-40 pb-24 lg:px-8 lg:pt-52 lg:pb-32"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="eyebrow text-leaf"
        >
          {eyebrow}
        </motion.p>
        <SplitHeading
          as="h1"
          tone="paper"
          text={title}
          className="display text-paper mt-6 max-w-[20ch] text-[2.8rem] sm:text-[4rem] lg:text-[5.4rem]"
        />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="text-paper/85 mt-8 max-w-[52ch] text-[1.05rem] leading-relaxed lg:text-[1.2rem]"
        >
          {intro}
        </motion.p>
      </motion.div>
    </section>
  );
}
