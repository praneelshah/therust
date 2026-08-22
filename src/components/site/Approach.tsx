import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { principles } from "@/lib/site-data";
import { SplitHeading } from "./motion-primitives";

export function Approach() {
  const [active, setActive] = useState(0);
  const current = principles[active] ?? principles[0]!;

  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] items-start gap-12 px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:px-8">
        <div>
          <SplitHeading
            as="h3"
            text="How we design"
            className="display text-forest max-w-[12ch] text-[2.8rem] sm:text-[3.4rem] lg:text-[4.2rem]"
          />

          <ul className="mt-14 flex flex-col">
            {principles.map((principle, i) => (
              <li key={principle.title}>
                <button
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`flex w-full items-center gap-4 px-5 py-5 text-left transition-colors duration-300 ${
                    active === i ? "bg-paper" : "bg-transparent"
                  }`}
                >
                  <span className="eyebrow text-leaf w-6 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="display text-forest text-[1.15rem] tracking-[-0.02em] lg:text-[1.35rem]">
                    {principle.title}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden">
          <AnimatePresence mode="sync">
            <motion.img
              key={current.image}
              src={current.image}
              alt={current.title}
              loading="lazy"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.p
              key={current.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="bg-paper text-forest absolute right-4 bottom-4 max-w-[38ch] p-6 text-[0.9rem] leading-relaxed lg:right-6 lg:bottom-6"
            >
              {current.body}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
