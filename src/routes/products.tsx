import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { Geography } from "@/components/site/Geography";
import { CtaBand } from "@/components/site/CtaBand";
import { SlideIn, RevealImage } from "@/components/site/motion-primitives";
import { categories, images, products } from "@/lib/site-data";

const title = "Products & Supply | The Rusty Shovel Landscape Shop";
const description =
  "Paving stone, retaining walls, natural stone, outdoor living, DIY sprinkler systems, artificial turf, water features, landscape lighting, ground cover, recycled rubber, shade and compact equipment — stocked in Regina.";

type ProductSearch = { category?: string };

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): ProductSearch => {
    const category = search["category"];
    return typeof category === "string" && category ? { category } : {};
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.products },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.products },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { category } = Route.useSearch();
  const navigate = useNavigate({ from: "/products" });

  const visible = category ? products.filter((p) => p.category === category) : products;

  const setCategory = (next?: string) =>
    navigate({ search: next ? { category: next } : {}, resetScroll: false });

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main>
        <PageHero
          eyebrow="Products & supply"
          title="A wide product selection"
          intro="We have a ton of landscaping products in stock. Whether you need rocks, landscaping tools, or anything in between, chances are we've got it — and if we don't, we'll get it."
          image={images.products}
        />

        <section id="products" className="mx-auto max-w-[1440px] px-6 py-24 lg:px-8 lg:py-32">
          <div className="flex flex-wrap items-center gap-2">
            <FilterChip active={!category} onClick={() => setCategory(undefined)}>
              All ({products.length})
            </FilterChip>
            {categories.map((c) => (
              <FilterChip
                key={c.name}
                active={category === c.name}
                onClick={() => setCategory(c.name)}
              >
                {c.name} ({c.count})
              </FilterChip>
            ))}
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-14">
            {visible.map((product, i) => (
              <SlideIn key={product.slug} index={i % 3}>
                <Link
                  to="/product/$slug"
                  params={{ slug: product.slug }}
                  className="group block h-full"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <RevealImage
                      src={product.cover}
                      alt={`${product.name} — ${product.bestFor}`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h2 className="display text-forest mt-6 max-w-[26ch] text-[1.6rem] tracking-[-0.02em] lg:text-[1.9rem]">
                    {product.name}
                  </h2>
                  <p className="text-forest/70 mt-2 text-[0.9rem]">
                    {[product.bestFor, product.availability].filter(Boolean).join(" · ")}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {[product.category, product.highlight].filter(Boolean).map((tag) => (
                      <li
                        key={tag}
                        className="border-forest/20 text-forest rounded-full border px-3 py-1 text-[0.75rem] tracking-[0.08em] uppercase"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </Link>
              </SlideIn>
            ))}
          </div>

          <div className="mt-20 flex flex-wrap gap-6">
            <Link
              to="/locations"
              className="eyebrow text-forest border-forest/25 hover:border-forest border-b pb-1 transition-colors"
            >
              Location & hours
            </Link>
            <Link
              to="/product-list"
              className="eyebrow text-forest border-forest/25 hover:border-forest border-b pb-1 transition-colors"
            >
              Everything we stock
            </Link>
          </div>
        </section>

        <Geography />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}

function FilterChip({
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
