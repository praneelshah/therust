import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { Approach } from "@/components/site/Approach";
import { Quotes } from "@/components/site/Quotes";
import { CtaBand } from "@/components/site/CtaBand";
import { Reveal, SlideIn, RevealImage } from "@/components/site/motion-primitives";
import { countries, images, projects, site } from "@/lib/site-data";

const title = "About Francis Landscapes — Philosophy, Firm Profile and Principal";
const description =
  "Founded in 1987 and based in Beirut, Francis Landscapes provides full planning, design and supervision services in landscape architecture, environmental planning and urban design across the Middle East, Africa and Europe.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.philosophy },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.philosophy },
    ],
  }),
  component: AboutPage,
});

const stats = [
  { value: String(new Date().getFullYear() - site.founded), label: "Years of practice" },
  { value: String(countries.length), label: "Countries built in" },
  { value: `${projects.length}`, label: "Selected projects" },
  { value: "3", label: "Continents" },
];

const sections = [
  {
    eyebrow: "Philosophy",
    image: images.philosophy,
    alt: "Public park by Francis Landscapes in Beirut",
    paragraphs: [
      "The Firm embodies a commitment to creative solutions that melds with cultural desires and functionality. The work is characterized by a philosophy of strong, simple design incorporating cultural and environmental forces that are unique to each site. This design philosophy is integrated with a clear understanding of costs, current construction techniques and scheduling, and guided by the ever important emphasis on the client's needs and goals.",
      "Exploring the relationship between art and culture, Francis Landscapes challenges traditional concepts of design. Their successful and innovative work results from balancing knowledge of history and tradition with sympathy for contemporary needs, while exploiting a clear understanding of both conceptual and material processes expressed through a mastery of construction and detail.",
    ],
  },
  {
    eyebrow: "Firm profile",
    image: images.profile,
    alt: "Urban masterplan by Francis Landscapes in Beirut",
    paragraphs: [
      "Based in Lebanon, Francis Landscapes is a professional firm comprised of landscape architects and planners. Founded in 1987, the firm provides full planning, design and supervision services in landscape architecture, environmental planning and urban design.",
      "The Firm's national and international projects are spread out in the Middle East, Africa and Europe and are located in numerous countries. They include a wide range of urban design, mountain and beach resorts, public parks, hotels, university campuses, sports clubs and office buildings as well as state-of-the-art residences, palaces and government buildings.",
      "The Firm has extensive experience in all facets of design, demonstrating competency regardless of the complexities of different climates, geographical locations, social situations and the variety of client expectations with the overriding goal being to provide excellence and timeless design.",
    ],
  },
  {
    eyebrow: "Principal",
    image: images.principal,
    alt: "Mountain garden by Francis Landscapes in Faqra, Lebanon",
    paragraphs: [
      "Frederic Francis is a landscape architect who has chosen this very particular profession out of deep passion and respect for nature, feelings that extend back to early childhood. His creative landscapes express harmony and serenity that can provide a real enchantment for the soul.",
      "After earning a Landscape Design degree in France in 1988, Francis graduated in Belgium as a landscape architect in 1992. Since his return to Lebanon in 1993, he has been managing Francis Landscapes.",
      "Frederic Francis has won numerous competitions for projects in Lebanon and abroad during these years, earning him a wide reputation.",
    ],
  },
];

function AboutPage() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main>
        <PageHero
          eyebrow="About us"
          title="A practice built on respect for the site"
          intro={`${site.intro} Founded in ${site.founded}, the firm provides full planning, design and supervision services in landscape architecture, environmental planning and urban design.`}
          image={images.philosophy}
        />

        <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-8 lg:py-32">
          <div className="flex flex-col gap-24 lg:gap-32">
            {sections.map((section, i) => (
              <div
                key={section.eyebrow}
                className={`grid items-start gap-12 lg:grid-cols-2 lg:gap-20 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Reveal>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <RevealImage
                      src={section.image}
                      alt={section.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Reveal>
                <SlideIn index={1}>
                  <p className="eyebrow text-leaf">{section.eyebrow}</p>
                  <div className="mt-6 flex flex-col gap-5 text-[1rem] leading-relaxed">
                    {section.paragraphs.map((p) => (
                      <p key={p.slice(0, 40)}>{p}</p>
                    ))}
                  </div>
                </SlideIn>
              </div>
            ))}
          </div>

          <div className="mt-24 grid grid-cols-2 gap-10 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.06}>
                <div className="border-forest/15 border-t pt-6">
                  <p className="display text-forest text-[2.6rem] leading-none lg:text-[3.4rem]">
                    {stat.value}
                  </p>
                  <p className="eyebrow text-forest mt-4">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Approach />
        <Quotes />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
