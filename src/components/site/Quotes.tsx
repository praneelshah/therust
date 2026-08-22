import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "motion/react";
import { quotes } from "@/lib/site-data";
import { SplitHeading } from "./motion-primitives";
import { SliderButton } from "./ProjectsSlider";

const slides = [...quotes, ...quotes, ...quotes];

export function Quotes() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "center" });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    onSelect();
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  const prev = useCallback(() => embla?.scrollPrev(), [embla]);
  const next = useCallback(() => embla?.scrollNext(), [embla]);

  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <SplitHeading
          as="h3"
          text="What the practice stands for"
          className="display text-forest mx-auto max-w-[26ch] text-center text-[2.4rem] sm:text-[3.2rem] lg:text-[4rem]"
        />
      </div>

      <div className="relative mt-16">
        <div className="bg-leaf/40 pointer-events-none absolute inset-y-0 left-0 w-[3.5rem]" />
        <div className="bg-leaf/40 pointer-events-none absolute inset-y-0 right-0 w-[3.5rem]" />

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y">
            {slides.map((item, i) => (
              <div
                key={`${item.author}-${i}`}
                className="min-w-0 shrink-0 basis-[86%] px-2 lg:basis-[72%]"
              >
                <motion.blockquote
                  animate={{ opacity: selected === i ? 1 : 0.5, scale: selected === i ? 1 : 0.95 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-sky flex aspect-[16/10] flex-col items-center justify-center gap-6 px-8 text-center lg:px-24"
                >
                  <p className="text-forest text-[1.05rem] leading-relaxed lg:text-[1.35rem]">
                    {item.quote}
                  </p>
                  <footer className="eyebrow text-forest">{item.author}</footer>
                </motion.blockquote>
              </div>
            ))}
          </div>
        </div>

        <SliderButton side="left" onClick={prev} />
        <SliderButton side="right" onClick={next} />
      </div>
    </section>
  );
}
