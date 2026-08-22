import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Reveal } from "@/components/site/motion-primitives";
import { countries, images, projects } from "@/lib/site-data";

const title = "Geographical Location — Projects by Country | Francis Landscapes";
const description =
  "Francis Landscapes projects listed by country across the Middle East, Africa and Europe — Lebanon, Saudi Arabia, Qatar, Jordan, Algeria, Kuwait, Morocco, Syria, Egypt and more.";

export const Route = createFileRoute("/locations")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.urban },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.urban },
    ],
  }),
  component: LocationsPage,
});

/** Selected projects are linkable; the rest of the list is reference only. */
const bySlugName = new Map(projects.map((p) => [p.name.toLowerCase(), p.slug]));

const ranked = [...countries].sort((a, b) => b.entries.length - a.entries.length);
const total = countries.reduce((sum, c) => sum + c.entries.length, 0);

function LocationsPage() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main>
        <PageHero
          eyebrow="Geographical location"
          title="Where the work stands"
          intro={`${total} projects across ${countries.length} countries in the Middle East, Africa and Europe.`}
          image={images.urban}
        />

        <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-8 lg:py-32">
          <div className="flex flex-col gap-16">
            {ranked.map((entry, ci) => (
              <Reveal key={entry.country} delay={Math.min(ci, 4) * 0.05}>
                <div className="grid gap-6 lg:grid-cols-[minmax(0,0.3fr)_minmax(0,1fr)] lg:gap-12">
                  <div className="border-forest/15 border-t pt-6">
                    <h2 className="display text-forest text-[1.8rem] tracking-[-0.02em] lg:text-[2.2rem]">
                      {entry.country}
                    </h2>
                    <p className="eyebrow text-forest/50 mt-3">
                      {entry.entries.length} {entry.entries.length === 1 ? "project" : "projects"}
                    </p>
                  </div>

                  <ul className="border-forest/15 grid gap-x-10 border-t pt-6 sm:grid-cols-2">
                    {entry.entries.map((item, i) => {
                      const slug = bySlugName.get(item.name.toLowerCase());
                      const row = (
                        <>
                          <span className="text-forest/50 w-28 shrink-0 text-[0.8rem] tracking-[0.06em] uppercase">
                            {item.year === "-" ? "" : item.year}
                          </span>
                          <span className="text-[0.95rem]">{item.name}</span>
                        </>
                      );
                      return (
                        <li
                          key={`${item.name}-${i}`}
                          className="border-forest/10 border-b py-3 last:border-b-0"
                        >
                          {slug ? (
                            <Link
                              to="/project/$slug"
                              params={{ slug }}
                              className="text-forest hover:text-leaf flex gap-4 transition-colors"
                            >
                              {row}
                            </Link>
                          ) : (
                            <span className="flex gap-4">{row}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 flex flex-wrap gap-6">
            <Link
              to="/projects"
              className="eyebrow text-forest border-forest/25 hover:border-forest border-b pb-1 transition-colors"
            >
              Selected projects
            </Link>
            <Link
              to="/project-list"
              className="eyebrow text-forest border-forest/25 hover:border-forest border-b pb-1 transition-colors"
            >
              Partial list of projects
            </Link>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
