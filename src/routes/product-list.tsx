import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Reveal } from "@/components/site/motion-primitives";
import { images, productList } from "@/lib/site-data";

const title = "Everything We Stock | The Rusty Shovel Landscape Shop";
const description =
  "The full shelf list at The Rusty Shovel — paving stone, retaining walls, natural stone, outdoor living, irrigation, drainage, artificial turf, water features, lighting, ground cover, recycled rubber, shade, compact equipment and tools.";

export const Route = createFileRoute("/product-list")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.history },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.history },
    ],
  }),
  component: ProductListPage,
});

const total = productList.reduce((sum, s) => sum + s.rows.length, 0);

function ProductListPage() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main>
        <PageHero
          eyebrow="Everything we stock"
          title="The whole shop, aisle by aisle"
          intro={`${total} product lines grouped the way the shop is laid out — with the brands and formats we carry noted where it helps.`}
          image={images.history}
        />

        <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-8 lg:py-32">
          <nav className="flex flex-wrap gap-2">
            {productList.map((section) => (
              <a
                key={section.title}
                href={`#${slugify(section.title)}`}
                className="eyebrow border-forest/20 text-forest hover:bg-paper rounded-full border px-4 py-2 transition-colors"
              >
                {section.title}
              </a>
            ))}
          </nav>

          <div className="mt-16 flex flex-col gap-20">
            {productList.map((section) => (
              <Reveal key={section.title}>
                <div id={slugify(section.title)} className="scroll-mt-28">
                  <div className="border-forest/15 flex items-baseline justify-between gap-6 border-t pt-6">
                    <h2 className="display text-forest text-[1.8rem] tracking-[-0.02em] lg:text-[2.4rem]">
                      {section.title}
                    </h2>
                    <span className="eyebrow text-forest/50 shrink-0">{section.rows.length}</span>
                  </div>

                  <ul className="mt-8 flex flex-col">
                    {section.rows.map((row, i) => (
                      <li
                        key={`${row.name}-${i}`}
                        className="border-forest/10 flex flex-col gap-1 border-b py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                      >
                        <span className="text-forest text-[0.95rem]">{row.name}</span>
                        {row.meta.length ? (
                          <span className="text-forest/55 shrink-0 text-[0.85rem] sm:text-right">
                            {row.meta.join(" · ")}
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 flex flex-wrap gap-6">
            <Link
              to="/products"
              className="eyebrow text-forest border-forest/25 hover:border-forest border-b pb-1 transition-colors"
            >
              Product categories
            </Link>
            <Link
              to="/locations"
              className="eyebrow text-forest border-forest/25 hover:border-forest border-b pb-1 transition-colors"
            >
              Location & hours
            </Link>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
