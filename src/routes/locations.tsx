import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Reveal } from "@/components/site/motion-primitives";
import { deliveryZones, hours, images, site } from "@/lib/site-data";

const title = "Location & Hours — Regina, SK | The Rusty Shovel Landscape Shop";
const description = `We've moved. The Rusty Shovel Landscape Shop is now at ${site.address.line1}, ${site.address.line2} ${site.address.line3}. Showroom hours, pickup and delivery across southern Saskatchewan.`;

export const Route = createFileRoute("/locations")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.story },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.story },
    ],
  }),
  component: LocationsPage,
});

function LocationsPage() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main>
        <PageHero
          eyebrow="Location & hours"
          title="We've moved"
          intro={`As of August 2nd, 2025 we are located at ${site.address.line1}, ${site.address.line2}, ${site.address.line3}. Phone ${site.phone}.`}
          image={images.story}
        />

        <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-8 lg:py-32">
          <div className="grid gap-16 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-24">
            <Reveal>
              <p className="eyebrow text-leaf">The shop</p>
              <address className="mt-6 text-[1.05rem] leading-relaxed not-italic">
                {site.fullName}
                <br />
                {site.address.line1}
                <br />
                {site.address.line2}, {site.address.line3}
              </address>
              <p className="mt-6 text-[0.95rem]">
                <a href={`tel:${site.phoneHref}`} className="hover:underline">
                  P {site.phone}
                </a>
                <br />F {site.fax}
                <br />
                <a href={`mailto:${site.email}`} className="hover:underline">
                  {site.email}
                </a>
              </p>
              <p className="text-forest/55 mt-6 text-[0.85rem] leading-relaxed">
                Mailing address: {site.mailing}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="eyebrow text-leaf">Showroom hours</p>
              <div className="mt-8 flex flex-col gap-12">
                {hours.map((block) => (
                  <div key={block.season}>
                    <div className="border-forest/15 flex items-baseline justify-between gap-6 border-t pt-5">
                      <h2 className="display text-forest text-[1.4rem] tracking-[-0.02em] lg:text-[1.7rem]">
                        {block.season}
                      </h2>
                      <span className="eyebrow text-forest/50 shrink-0">{block.note}</span>
                    </div>
                    <ul className="mt-4 flex flex-col">
                      {block.rows.map((row) => (
                        <li
                          key={row.days}
                          className="border-forest/10 flex flex-col gap-1 border-b py-3 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                        >
                          <span className="text-forest text-[0.95rem]">{row.days}</span>
                          <span className="text-forest/55 shrink-0 text-[0.85rem] sm:text-right">
                            {row.time}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="mt-24 flex flex-col gap-16">
            <Reveal>
              <p className="eyebrow text-leaf">Pickup & delivery</p>
              <p className="text-forest/75 mt-4 max-w-[62ch] text-[0.95rem] leading-relaxed">
                Everything landscaping, delivered right to your door. And not with small print
                saying Regina only — we're delivering to Moose Jaw, Weyburn, Estevan, and all the
                communities in between.
              </p>
            </Reveal>

            {deliveryZones.map((entry, ci) => (
              <Reveal key={entry.zone} delay={Math.min(ci, 4) * 0.05}>
                <div className="grid gap-6 lg:grid-cols-[minmax(0,0.3fr)_minmax(0,1fr)] lg:gap-12">
                  <div className="border-forest/15 border-t pt-6">
                    <h2 className="display text-forest text-[1.8rem] tracking-[-0.02em] lg:text-[2.2rem]">
                      {entry.zone}
                    </h2>
                    <p className="eyebrow text-forest/50 mt-3">
                      {entry.entries.length} {entry.entries.length === 1 ? "note" : "notes"}
                    </p>
                  </div>

                  <ul className="border-forest/15 grid gap-x-10 border-t pt-6 sm:grid-cols-2">
                    {entry.entries.map((item, i) => (
                      <li
                        key={`${item.name}-${i}`}
                        className="border-forest/10 border-b py-3 last:border-b-0"
                      >
                        <span className="flex gap-4">
                          <span className="text-forest/50 w-28 shrink-0 text-[0.8rem] tracking-[0.06em] uppercase">
                            {item.note}
                          </span>
                          <span className="text-[0.95rem]">{item.name}</span>
                        </span>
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
              All products
            </Link>
            <Link
              to="/product-list"
              className="eyebrow text-forest border-forest/25 hover:border-forest border-b pb-1 transition-colors"
            >
              Everything we stock
            </Link>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
