import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import type { ReactNode } from "react";

/** Fade + rise on scroll into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const TONES = {
  forest: { from: "oklch(0.62 0.05 137)", to: "oklch(0.34 0.078 137)" },
  paper: { from: "oklch(0.85 0.02 106)", to: "oklch(0.995 0.004 106)" },
} as const;

function Char({
  char,
  progress,
  start,
  end,
  tone,
}: {
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  tone: keyof typeof TONES;
}) {
  const { from, to } = TONES[tone];
  const color = useTransform(progress, [start, end], [from, to]);
  const y = useTransform(progress, [start, end], ["0.42em", "0em"]);
  const opacity = useTransform(progress, [start, Math.min(end, start + 0.12)], [0, 1]);

  return (
    <motion.span className="inline-block" style={{ color, y, opacity }}>
      {char}
    </motion.span>
  );
}

/**
 * Display heading whose characters rise and darken as the heading scrolls
 * through the viewport — the scroll-linked text reveal used on the reference site.
 */
export function SplitHeading({
  text,
  className,
  as: Tag = "h2",
  tone = "forest",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4";
  tone?: "forest" | "paper";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.92", "end 0.45"],
  });

  const words = text.split(" ");
  const total = Math.max(text.replace(/ /g, "").length, 1);
  let index = 0;

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <div ref={ref} aria-hidden="true" className="inline-block">
        {words.map((word, wi) => (
          <span key={`${word}-${wi}`} className="inline-block whitespace-nowrap">
            {word.split("").map((char, ci) => {
              const i = index++;
              const start = (i / total) * 0.62;
              return (
                <Char
                  key={`${char}-${ci}`}
                  char={char}
                  progress={scrollYProgress}
                  start={start}
                  end={start + 0.38}
                  tone={tone}
                />
              );
            })}
            {wi < words.length - 1 ? <span className="inline-block">&nbsp;</span> : null}
          </span>
        ))}
      </div>
    </Tag>
  );
}

/**
 * Scroll-scrubbed image reveal, matching the reference site's `data-image-anim`:
 * a ScrollTrigger running from "top bottom" to "bottom 50%" that drives
 * opacity 30%→100%, y -10%→5% and scale 1.3→1.2. The image stays slightly
 * over-scaled at rest, so it always fills its cropping container.
 */
export function RevealImage({
  src,
  alt,
  className,
  sizes,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 0.5"] });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "5%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.3, 1.2]);

  return (
    <motion.img
      ref={ref}
      src={src}
      alt={alt}
      loading="lazy"
      sizes={sizes}
      className={className}
      style={{ opacity, y, scale }}
    />
  );
}

/**
 * Staggered slide-in from the right, matching the reference site's
 * `reason_block` timeline: xPercent 100%→0% with opacity 0→1, 0.4s apart.
 */
export function SlideIn({
  children,
  index = 0,
  className,
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ x: "12%", opacity: 0 }}
      whileInView={{ x: "0%", opacity: 1 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1.1, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
