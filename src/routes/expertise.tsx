import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { ServiceCards } from "@/components/site/ServiceCards";
import { Capabilities } from "@/components/site/Capabilities";
import { CtaBand } from "@/components/site/CtaBand";
import { SlideIn, SplitHeading, RevealImage } from "@/components/site/motion-primitives";
import { categories, images } from "@/lib/site-data";

const title = "Expertise — Landscape Architecture, Planning and Urban Design | Francis Landscapes";
const description =
  "Full planning, design and supervision services across urban planning, residential gardens, public parks, resorts, campuses, roof gardens and commercial grounds.";

export const Route = createFileRoute("/expertise")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.expertise },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.expertise },
    ],
  }),
  component: ExpertisePage,
});

const services = [
  {
    name: "Planning",
    body: "Environmental planning and urban design frameworks that set how a site is structured, approached and inhabited before a single line of planting is drawn.",
  },
  {
    name: "Design",
    body: "Full design development from concept through to construction detail, resolving levels, materials, water and planting into one coherent landscape.",
  },
  {
    name: "Supervision",
    body: "On-site supervision through construction, holding the design to its intent across contractors, climates and long programmes.",
  },
];

function ExpertisePage() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main>
        <PageHero
          eyebrow="Our expertise"
          title="Planning, design and supervision"
          intro="The firm provides full planning, design and supervision services in landscape architecture, environmental planning and urban design — from a private courtyard to a 600,000m² district."
          image={images.expertise}
        />

        <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-8 lg:py-32">
          <p className="eyebrow text-forest">What we provide</p>
          <div className="mt-12 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((item, i) => (
              <SlideIn key={item.name} index={i}>
                <div className="border-forest/15 border-t pt-6">
                  <SplitHeading
                    text={item.name}
                    className="display text-forest text-[1.6rem] tracking-[-0.02em]"
                  />
                  <p className="mt-4 text-[0.95rem] leading-relaxed">{item.body}</p>
                </div>
              </SlideIn>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-6 pb-24 lg:px-8 lg:pb-32">
          <p className="eyebrow text-forest">Project types</p>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-14">
            {categories.map((category, i) => (
              <SlideIn key={category.name} index={i % 3}>
                <Link to="/projects" search={{ category: category.name }} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <RevealImage
                      src={category.image}
                      alt={category.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-6 flex items-baseline justify-between gap-4">
                    <h2 className="display text-forest text-[1.5rem] tracking-[-0.02em] lg:text-[1.8rem]">
                      {category.name}
                    </h2>
                    <span className="eyebrow text-forest/50 shrink-0">
                      {category.count} {category.count === 1 ? "project" : "projects"}
                    </span>
                  </div>
                  <p className="mt-3 text-[0.95rem] leading-relaxed">{category.blurb}</p>
                </Link>
              </SlideIn>
            ))}
          </div>
        </section>

        <ServiceCards />
        <Capabilities />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
