import { productList } from "@/lib/site-data";
import { Reveal, SplitHeading } from "./motion-primitives";

/** Irrigation is where the business started, so it is called out on its own. */
const HOME = "IRRIGATION & SPRINKLERS";

const countByName = new Map(productList.map((s) => [s.title, s.rows.length]));

const homeCount = countByName.get(HOME) ?? 0;
const totalLines = [...countByName.values()].reduce((a, b) => a + b, 0);
const totalSections = countByName.size;

export function Geography() {
  return (
    <section className="pb-24 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow text-leaf">What we stock</p>
        </Reveal>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-20">
          <SplitHeading
            as="h3"
            text="Everything landscaping, on one lot"
            className="display text-forest max-w-[16ch] text-[2.4rem] sm:text-[3.2rem] lg:text-[4rem]"
          />
          <Reveal delay={0.1}>
            <p className="text-forest/75 max-w-[46ch] text-[0.95rem] leading-relaxed">
              Irrigation, hardscapes, artificial turf, water features, landscape rock and everything
              in between — {totalLines} product lines across {totalSections} sections of the shop.
            </p>
          </Reveal>
        </div>

        {/* Where the business started: a figure, not a bar — it would flatten the rest. */}
        <Reveal delay={0.1}>
          <div className="bg-paper border-leaf mt-14 flex flex-col gap-6 border-l-2 px-7 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-10 lg:mt-20 lg:px-10">
            <div>
              <p className="eyebrow text-forest">
                {HOME} <span className="text-leaf">//</span> where we started
              </p>
              <p className="text-forest/70 mt-3 max-w-[44ch] text-[0.9rem] leading-relaxed">
                Born out of a wholesale irrigation operation in 2002 — sprinklers are still the
                deepest shelf in the shop, and every system we sell is designed in house.
              </p>
            </div>
            <p className="text-forest shrink-0 text-[3.4rem] leading-none font-semibold tracking-[-0.03em] lg:text-[4.2rem]">
              {homeCount}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
