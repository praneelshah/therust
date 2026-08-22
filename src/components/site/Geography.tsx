import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { countries } from "@/lib/site-data";
import { Reveal, SplitHeading } from "./motion-primitives";

/**
 * The firm describes its reach as "the Middle East, Africa and Europe" — these
 * groupings follow that wording, with Central Asia split out for Kyrgyzstan.
 */
const REGIONS: { name: string; members: string[] }[] = [
  {
    name: "Middle East",
    members: [
      "LEBANON",
      "SAUDI ARABIA",
      "QATAR",
      "JORDAN",
      "SYRIA",
      "OMAN",
      "KUWAIT",
      "IRAQ",
      "ABU DHABI",
      "DUBAI",
    ],
  },
  { name: "Africa", members: ["ALGERIA", "MOROCCO", "NIGERIA", "EGYPT", "LIBYA"] },
  { name: "Europe", members: ["BELGIUM", "ENGLAND", "FRANCE"] },
  { name: "Central Asia", members: ["KYRGYZSTAN"] },
];

const HOME = "LEBANON";

const countByName = new Map(countries.map((c) => [c.country, c.entries.length]));

const regions = REGIONS.map((region) => {
  const rows = region.members
    .map((name) => ({ name, count: countByName.get(name) ?? 0 }))
    .filter((r) => r.count > 0)
    .sort((a, b) => b.count - a.count);
  return {
    ...region,
    rows: rows.filter((r) => r.name !== HOME),
    total: rows.reduce((sum, r) => sum + r.count, 0),
  };
}).filter((r) => r.rows.length > 0);

const homeCount = countByName.get(HOME) ?? 0;
const totalProjects = [...countByName.values()].reduce((a, b) => a + b, 0);
const totalCountries = countByName.size;
const abroadProjects = totalProjects - homeCount;
const homeShare = Math.round((homeCount / totalProjects) * 100);

/**
 * Lebanon is six times the next country, so it is shown as a figure rather than a
 * bar — that keeps the international bars on a scale where they can be compared.
 */
const MAX = Math.max(...regions.flatMap((r) => r.rows.map((row) => row.count)));

/** Middle East runs nine rows, which balances the other three regions beside it. */
const columns = [regions.slice(0, 1), regions.slice(1)];

export function Geography() {
  return (
    <section className="pb-24 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow text-leaf">Where we've built</p>
        </Reveal>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-20">
          <SplitHeading
            as="h3"
            text="Nineteen countries, three continents"
            className="display text-forest max-w-[16ch] text-[2.4rem] sm:text-[3.2rem] lg:text-[4rem]"
          />
          <Reveal delay={0.1}>
            <p className="text-forest/75 max-w-[46ch] text-[0.95rem] leading-relaxed">
              The Firm's national and international projects are spread out in the Middle East,
              Africa and Europe — {totalProjects} in all, across {totalCountries} countries.
            </p>
          </Reveal>
        </div>

        {/* Home ground: a figure, not a bar — it would flatten every other country. */}
        <Reveal delay={0.1}>
          <div className="bg-paper border-leaf mt-14 flex flex-col gap-6 border-l-2 px-7 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-10 lg:mt-20 lg:px-10">
            <div>
              <p className="eyebrow text-forest">
                {HOME} <span className="text-leaf">//</span> home ground
              </p>
              <p className="text-forest/70 mt-3 max-w-[44ch] text-[0.9rem] leading-relaxed">
                Based in Beirut since 1987 — {homeShare}% of the practice's built work stands in
                Lebanon.
              </p>
            </div>
            <p className="text-forest shrink-0 text-[3.4rem] leading-none font-semibold tracking-[-0.03em] lg:text-[4.2rem]">
              {homeCount}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="border-forest/20 mt-16 flex items-baseline justify-between gap-6 border-t pt-4 lg:mt-20">
            <p className="eyebrow text-forest">
              Abroad <span className="text-leaf">//</span>
            </p>
            <p className="text-forest/45 text-[0.75rem] tracking-[0.08em] uppercase">
              {abroadProjects} projects · {totalCountries - 1} countries
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-x-20 gap-y-12 lg:grid-cols-2">
          {columns.map((group, gi) => (
            <div key={gi} className="flex flex-col gap-12">
              {group.map((region) => (
                <Reveal key={region.name} delay={0.05}>
                  <div>
                    <h4 className="eyebrow text-forest/55">{region.name}</h4>
                    <ul className="mt-4 flex flex-col">
                      {region.rows.map((row, i) => (
                        <CountryRow key={row.name} name={row.name} count={row.count} index={i} />
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-16">
          <Link
            to="/locations"
            className="eyebrow text-forest border-forest/25 hover:border-forest inline-block border-b pb-1 transition-colors"
          >
            Browse projects by country
          </Link>
        </div>
      </div>
    </section>
  );
}

function CountryRow({ name, count, index }: { name: string; count: number; index: number }) {
  // Floor keeps a single-project country visible; the value beside it stays exact.
  const width = Math.max((count / MAX) * 100, 2);

  return (
    <li className="group border-forest/10 border-b last:border-b-0">
      <div className="flex items-center gap-4 py-2.5">
        <span className="text-forest/70 group-hover:text-forest w-[8.5rem] shrink-0 text-[0.8rem] tracking-[0.06em] uppercase transition-colors">
          {name}
        </span>

        <span aria-hidden="true" className="relative h-1.5 flex-1">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.9, delay: 0.05 * index, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: `${width}%`, transformOrigin: "left" }}
            className="bg-sage group-hover:bg-leaf absolute inset-y-0 left-0 rounded-r-[3px] transition-colors"
          />
        </span>

        <span className="text-forest/70 w-7 shrink-0 text-right text-[0.85rem] tabular-nums">
          {count}
        </span>
      </div>
    </li>
  );
}
