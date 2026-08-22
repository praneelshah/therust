import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { RevealImage } from "@/components/site/motion-primitives";
import { categories, gallery, images } from "@/lib/site-data";

const title = "Inspiration | The Rusty Shovel Landscape Shop";
const description =
  "Our inspiration gallery of customer, contractor and supplier project photos — paving stone, retaining walls, natural stone, ponds and waterfalls, landscape lighting, artificial turf and putting greens.";

export const Route = createFileRoute("/inspiration")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.gallery },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.gallery },
    ],
  }),
  component: InspirationPage,
});

function InspirationPage() {
  const [filter, setFilter] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const visible = filter ? gallery.filter((g) => g.category === filter) : gallery;
  const active = lightbox === null ? null : visible[lightbox];

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main>
        <PageHero
          eyebrow="Inspiration"
          title="Need some inspiration before you start?"
          intro={`${gallery.length} project photos from customers, contractors and our suppliers. If you're struggling with deciding on the perfect look for your outdoor space, start here.`}
          image={images.gallery}
        />

        <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-8 lg:py-32">
          <div className="flex flex-wrap items-center gap-2">
            <Chip active={!filter} onClick={() => setFilter(null)}>
              All
            </Chip>
            {categories.map((c) => (
              <Chip key={c.name} active={filter === c.name} onClick={() => setFilter(c.name)}>
                {c.name}
              </Chip>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
            {visible.map((item, i) => (
              <button
                key={item.src}
                onClick={() => setLightbox(i)}
                className="group relative aspect-square overflow-hidden"
                aria-label={`View ${item.title}`}
              >
                <RevealImage
                  src={item.src}
                  alt={`${item.title} — ${item.detail}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="bg-forest-deep/70 text-paper absolute inset-x-0 bottom-0 translate-y-full p-3 text-left transition-transform duration-300 group-hover:translate-y-0">
                  <span className="eyebrow block">{item.title}</span>
                  <span className="mt-1 block text-[0.75rem] opacity-80">{item.detail}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <AnimatePresence>
          {active ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightbox(null)}
              className="bg-forest-deep/95 fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-12"
            >
              <button
                onClick={() => setLightbox(null)}
                aria-label="Close"
                className="text-paper hover:text-leaf absolute top-6 right-6 transition-colors"
              >
                <X className="h-7 w-7" />
              </button>
              <motion.figure
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-full flex-col items-center gap-4"
              >
                <img
                  src={active.src}
                  alt={`${active.title} — ${active.detail}`}
                  className="max-h-[80vh] w-auto max-w-full object-contain"
                />
                <figcaption className="text-paper text-center">
                  <span className="eyebrow block">{active.title}</span>
                  <span className="mt-1 block text-[0.8rem] opacity-75">{active.detail}</span>
                </figcaption>
              </motion.figure>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`eyebrow rounded-full px-4 py-2 transition-colors ${
        active ? "bg-forest text-paper" : "border-forest/20 text-forest hover:bg-paper border"
      }`}
    >
      {children}
    </button>
  );
}
