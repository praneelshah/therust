import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { ServiceCards } from "@/components/site/ServiceCards";
import { SolutionsBand } from "@/components/site/SolutionsBand";
import { Capabilities } from "@/components/site/Capabilities";
import { ProductsSlider } from "@/components/site/ProductsSlider";
import { Approach } from "@/components/site/Approach";
import { Quotes } from "@/components/site/Quotes";
import { Geography } from "@/components/site/Geography";
import { CtaBand } from "@/components/site/CtaBand";
import { Footer } from "@/components/site/Footer";
import { images } from "@/lib/site-data";

const title = "The Rusty Shovel Landscape Shop — Design, Supply, Support";
const description =
  "Regina's landscape supply shop. Paving stone, retaining walls, DIY sprinkler systems, artificial turf, water features, landscape lighting and decorative rock — supplying professional landscape contractors and DIY homeowners since 2010.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.hero },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main>
        <Hero />
        <ServiceCards />
        <Capabilities />
        <Geography />
        <SolutionsBand />
        <ProductsSlider />
        <Approach />
        <Quotes />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
