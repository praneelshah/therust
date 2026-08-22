import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { ServiceCards } from "@/components/site/ServiceCards";
import { Capabilities } from "@/components/site/Capabilities";
import { CtaBand } from "@/components/site/CtaBand";
import { SlideIn, SplitHeading, RevealImage } from "@/components/site/motion-primitives";
import { categories, images } from "@/lib/site-data";

const title = "What We Do — Design, Supply, Support | The Rusty Shovel";
const description =
  "Landscape design services, free DIY project and sprinkler quotes, a complimentary on-site project consult, installation resources and an expansive stock of landscaping products in Regina.";

export const Route = createFileRoute("/what-we-do")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.services },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.services },
    ],
  }),
  component: WhatWeDoPage,
});

const services = [
  {
    name: "Landscape design services",
    body: "Having trouble bringing your vision — or lack thereof — to life? We've partnered with Alicia at Thrive Landscape Design, working out of our shop, to offer full service custom 2D and 3D landscape design packages.",
  },
  {
    name: "Free DIY project quotes",
    body: "Looking for a new sprinkler, patio, pond or lighting system? Send pictures and measurements and we'll crunch the numbers and tell you exactly what products you need and at what cost.",
  },
  {
    name: "The Rusty Shovel Project Consult",
    body: "A complimentary, high-touch service designed to give Regina area homeowners the clarity and confidence to move from idea to action. On-site guidance, realistic scope and budget direction, material recommendations, DIY or contractor referral pathways.",
  },
  {
    name: "Project resources & support",
    body: "We have all the resources you need to learn how to install anything we carry — paving stone patterns and base prep, setting sprinklers, pond construction, or anything else you can dream up.",
  },
  {
    name: "Contractor referral program",
    body: "Not everyone wants to swing the shovel. If you'd rather hire it out, we'll connect you with the qualified installers we work with every day. DIY or done for you — we make it easy.",
  },
  {
    name: "Products & supply",
    body: "Take a look through our product selection and see why we are the number one choice to supply all of your landscaping needs — with delivery right to your door across southern Saskatchewan.",
  },
];

function WhatWeDoPage() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main>
        <PageHero
          eyebrow="What we do"
          title="We pride ourselves on being more than just a supplier"
          intro="Planning and installing your own outdoor oasis can be tough. That's where we come in — we can help you the whole way through with landscape design services, free DIY project quotes, installation resources and knowledge, and an expansive stock of all the products you need to do it."
          image={images.services}
        />

        <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-8 lg:py-32">
          <p className="eyebrow text-forest">How we help</p>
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
          <p className="eyebrow text-forest">Product categories</p>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-14">
            {categories.map((category, i) => (
              <SlideIn key={category.name} index={i % 3}>
                <Link to="/products" search={{ category: category.name }} className="group block">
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
                      {category.count} {category.count === 1 ? "product" : "products"}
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
