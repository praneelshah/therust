import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { products } from "@/lib/site-data";
import { Reveal, SplitHeading, RevealImage } from "./motion-primitives";
import { PillCta } from "./Header";

/** The slider leads with the aisles that carry the fullest write-ups. */
const featured = [...products]
  .filter((p) => p.body.length > 0)
  .sort((a, b) => b.body.length - a.body.length)
  .slice(0, 10);

/** Chip colours: category, brands, availability. */
function tagClass(index: number, total: number) {
  if (index === 0) return "bg-sand text-forest-deep";
  if (index === total - 1) return "bg-[#f2f2e9] text-forest-deep";
  return "bg-forest-deep text-paper";
}

export function ProductsSlider() {
  const [emblaRef, embla] = useEmblaCarousel({
    loop: true,
    align: "center",
    duration: 55,
    containScroll: false,
  });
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
    <section id="products" className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <SplitHeading
          as="h3"
          text="Products & supply"
          className="display text-forest mx-auto max-w-[14ch] text-center text-[2.8rem] sm:text-[3.6rem] lg:text-[4.6rem]"
        />
      </div>

      <div className="relative mt-16">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex h-[90vh] min-h-[35rem] touch-pan-y">
            {featured.map((product, i) => {
              const tags = [product.category, product.brands, product.availability].filter(Boolean);
              return (
                <div
                  key={product.slug}
                  className={`flex min-w-0 shrink-0 basis-full items-center justify-center transition-[padding] duration-1000 ease-out ${
                    selected === i ? "px-6 py-16 lg:px-[8.5rem] lg:py-[6rem]" : "p-0"
                  }`}
                >
                  <article className="relative h-full w-full overflow-hidden rounded-[0.2rem]">
                    <RevealImage
                      src={product.cover}
                      alt={`${product.name} — ${product.bestFor}`}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      className="absolute inset-0 z-[2] opacity-50"
                      style={{
                        backgroundImage: "linear-gradient(180deg, transparent 50%, #0a1305)",
                      }}
                    />

                    <div className="relative z-[3] flex h-full flex-col justify-between p-6 lg:p-10">
                      <div className="flex flex-wrap gap-2">
                        {tags.map((tag, ti) => (
                          <span
                            key={tag}
                            className={`eyebrow rounded-[0.1rem] px-3 py-1.5 ${tagClass(ti, tags.length)}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex max-w-[37.5rem] flex-col items-start gap-2">
                        <h4 className="display text-paper text-[2rem] lg:text-[3.4rem]">
                          {product.name}
                        </h4>
                        <Link
                          to="/product/$slug"
                          params={{ slug: product.slug }}
                          className="eyebrow text-paper/90 border-paper/40 hover:border-paper border-b pb-0.5 transition-colors"
                        >
                          View product
                        </Link>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        <SliderButton side="left" onClick={prev} />
        <SliderButton side="right" onClick={next} />
      </div>

      <div className="mx-auto mt-16 flex max-w-[1440px] flex-col items-center gap-8 px-6 text-center lg:px-8">
        <Reveal>
          <p className="statement text-forest mx-auto max-w-[42ch] text-[1.6rem] sm:text-[1.85rem] lg:text-[2.1rem]">
            Take a look through our product selection and see why we are the number one choice to
            supply all of your landscaping needs.
          </p>
        </Reveal>
        <PillCta label="All products" to="/products" />
      </div>
    </section>
  );
}

export function SliderButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ArrowLeft : ArrowRight;
  return (
    <button
      onClick={onClick}
      aria-label={side === "left" ? "Previous" : "Next"}
      className={`bg-leaf text-forest-deep absolute top-1/2 z-10 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full transition-transform duration-300 hover:scale-110 ${
        side === "left" ? "left-2 lg:left-4" : "right-2 lg:right-4"
      }`}
    >
      <Icon className="h-5 w-5" strokeWidth={2.5} />
    </button>
  );
}
