import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { Approach } from "@/components/site/Approach";
import { Quotes } from "@/components/site/Quotes";
import { CtaBand } from "@/components/site/CtaBand";
import { Reveal, SlideIn, RevealImage } from "@/components/site/motion-primitives";
import { credits, images, productList, site } from "@/lib/site-data";

const title = "About Us — The Rusty Shovel Landscape Shop, Regina";
const description =
  "Founded in 2010 and locally owned in Regina, The Rusty Shovel Landscape Shop supplies irrigation, hardscapes, artificial turf, water features, landscape rock and everything in between to contractors and DIY homeowners.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

const totalLines = productList.reduce((sum, s) => sum + s.rows.length, 0);

const stats = [
  { value: String(new Date().getFullYear() - site.founded), label: "Years in Regina" },
  { value: "7–10", label: "Full time staff" },
  { value: `${totalLines}`, label: "Product lines stocked" },
  { value: `${credits.brands.length}`, label: "Supplier partners" },
];

const sections = [
  {
    eyebrow: "Who are we?",
    image: images.story,
    alt: "Inside The Rusty Shovel showroom in Regina",
    paragraphs: [
      "The Rusty Shovel Landscape Shop is your one-stop shop for all of your landscaping needs in Regina. We offer the products and the knowledge to pull off all your projects: irrigation, hardscapes, artificial turf, water features, landscape rocks and everything in between.",
      "We're locally owned and operated, so this lets us treat every customer like family, making sure they get the absolute best product and advice for the job.",
    ],
  },
  {
    eyebrow: "The Rusty Shovel's history",
    image: images.history,
    alt: "Paving stone patio supplied by The Rusty Shovel",
    paragraphs: [
      "The Rusty Shovel Landscape Shop was founded in 2010 by Steve and Bev Kesslering and their nephew Sean and Katlyn Stefan. Born out of the wholesale irrigation operation Rain Pro Supply that Steve started in 2002, and the online DIY sprinkler system company Sprinkler Daddy that Sean and his dad Randy started in 2008, The Rusty Shovel was a response to the growing Saskatchewan market and a lack of quality, independent suppliers offering good product with great advice at a competitive price.",
      "To complement the already strong offering of irrigation products, The Rusty Shovel added a full line of water features, landscape lighting, hardscapes, artificial turf, specialty rock, landscape fabric, edging, tools and more to serve homeowners and professional landscape and irrigation contractors alike.",
      "Sean and Katlyn Stefan purchased the company from Steve and Bev Kesslering in 2014, with Steve remaining on board to continue to benefit the operation with his 35+ years of experience and expertise in the industry. Since 2010 the business has grown from 3 to 7–10 full time employees, with up to 25 during our busy season.",
    ],
  },
  {
    eyebrow: "Our team",
    image: images.team,
    alt: "The Rusty Shovel team at the Regina showroom",
    paragraphs: [
      "Sean Stefan, owner and co-founder, cut his teeth in the landscape industry doing irrigation design and supply with his uncle Steve Kesslering. From ponds to putting greens and everything in between, Sean has seen it all — and by constantly going to training and making sure his staff goes along as well, he has set the shop up with the best product and staff the Queen City has to offer.",
      "Joey Lavoie, our general manager, came to us with over a decade on the operator, manager and installation side, and worked his way up through project sales, irrigation design, key account management and our distribution centre. Terry Simpson has over 30 years of irrigation experience and is our head of all things irrigation. Betty Krienke, our administrative coordinator, is likely the first voice you hear on the phone and is known best for making problems go away.",
      "Ryan Riffel brings a strong background in sales, account management and installation to our key account and project sales. And Steve Kesslering, co-founder and the original knowledge base that brought The Rusty Shovel to where it is today, still works behind the scenes keeping the books in order and providing guidance on product and operations.",
    ],
  },
  {
    eyebrow: "Our suppliers",
    image: images.services,
    alt: "Belgard paving stone patio and steps",
    paragraphs: [
      "The Rusty Shovel takes pride in creating quality relationships with our customers and suppliers. We're always looking to supply new, top-notch landscaping materials.",
      credits.brands.join(", ") + ".",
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
          title="Your friendly neighbourhood landscape shop"
          intro={`${site.intro} Locally owned and operated in Regina since ${site.founded} — ${site.tagline}.`}
          image={images.story}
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
