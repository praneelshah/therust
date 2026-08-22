import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Reveal, RevealImage } from "@/components/site/motion-primitives";
import { products } from "@/lib/site-data";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const index = products.findIndex((p) => p.slug === params.slug);
    if (index === -1) throw notFound();
    return {
      product: products[index]!,
      prev: products[(index - 1 + products.length) % products.length]!,
      next: products[(index + 1) % products.length]!,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { product } = loaderData;
    const title = `${product.name} — ${product.bestFor} | The Rusty Shovel`;
    const description =
      product.body[0] ??
      `${product.name} for ${product.bestFor.toLowerCase()}, stocked at The Rusty Shovel Landscape Shop in Regina.`;
    return {
      meta: [
        { title },
        { name: "description", content: description.slice(0, 300) },
        { property: "og:title", content: title },
        { property: "og:description", content: description.slice(0, 300) },
        { property: "og:type", content: "article" },
        { property: "og:image", content: product.cover },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: product.cover },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product, prev, next } = Route.useLoaderData();

  const facts = [
    { label: "Product", value: product.name },
    { label: "Best for", value: product.bestFor },
    { label: "Brands", value: product.brands },
    { label: "Availability", value: product.availability },
    { label: "Why it's here", value: product.highlight },
  ].filter((f) => f.value);

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main>
        <PageHero
          eyebrow={product.category}
          title={product.name}
          intro={[product.bestFor, product.brands].filter(Boolean).join(" · ")}
          image={product.cover}
        />

        <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-8 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-20">
            <Reveal>
              <dl className="flex flex-col">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="border-forest/15 flex justify-between gap-6 border-t py-4"
                  >
                    <dt className="eyebrow text-forest/60 shrink-0">{fact.label}</dt>
                    <dd className="text-forest text-right text-[0.95rem]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.1}>
              {product.body.length ? (
                <div className="flex flex-col gap-5 text-[1rem] leading-relaxed">
                  {product.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                </div>
              ) : (
                <p className="text-forest/70 text-[1rem] leading-relaxed">
                  {product.name} for {product.bestFor.toLowerCase()}, stocked at the shop. Come down
                  and have a look, or send us pictures and measurements for a quote.
                </p>
              )}
            </Reveal>
          </div>

          {product.gallery.length ? (
            <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:gap-8">
              {product.gallery.map((src, i) => (
                <div
                  key={src}
                  className={`relative overflow-hidden ${
                    i % 3 === 0 ? "aspect-[16/10] sm:col-span-2" : "aspect-[4/3]"
                  }`}
                >
                  <RevealImage
                    src={src}
                    alt={`${product.name}, image ${i + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          ) : null}

          <nav className="border-forest/15 mt-20 flex flex-col gap-6 border-t pt-8 sm:flex-row sm:justify-between">
            <Link
              to="/product/$slug"
              params={{ slug: prev.slug }}
              className="group flex items-center gap-3"
            >
              <ArrowLeft
                className="text-leaf h-4 w-4 transition-transform group-hover:-translate-x-1"
                strokeWidth={3}
              />
              <span>
                <span className="eyebrow text-forest/50 block">Previous</span>
                <span className="display text-forest text-[1.2rem]">{prev.name}</span>
              </span>
            </Link>
            <Link
              to="/product/$slug"
              params={{ slug: next.slug }}
              className="group flex items-center gap-3 sm:text-right"
            >
              <span className="order-1 sm:order-none">
                <span className="eyebrow text-forest/50 block">Next</span>
                <span className="display text-forest text-[1.2rem]">{next.name}</span>
              </span>
              <ArrowRight
                className="text-leaf order-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                strokeWidth={3}
              />
            </Link>
          </nav>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
