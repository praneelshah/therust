import { images } from "@/lib/site-data";
import { SplitHeading, RevealImage } from "./motion-primitives";
import { TextCta } from "./Header";

/** Organic clip shapes used on the two lead cards. */
const LEAF_1 =
  "M0.6463560371517028,0.0006675932203389831c0.09826934984520123,0.08692655367231639,0.1883312693498452,0.19660734463276838,0.253953560371517,0.33459039548022596h-0.00029721362229102167c0.10019814241486068,0.21065819209039546,0.12170588235294118,0.44207344632768364,0.07086996904024767,0.6628050847457627h-0.7325820433436533c-0.14874922600619195,-0.1859774011299435,-0.23651702786377707,-0.41506214689265536,-0.23651702786377707,-0.6628050847457627c0,-0.116590395480226,0.01948297213622291,-0.22895197740112996,0.05558204334365325,-0.33459039548022596h0.5889907120743034z";
const LEAF_2 =
  "M0.998229381443299,0.0006675932203389831c0.020103092783505153,0.3851949152542373,-0.16554639175257732,0.7646892655367231,-0.49972164948453607,0.948909604519774c-0.0339201030927835,0.01870056497175141,-0.06839690721649484,0.034833333333333334,-0.10324226804123711,0.048485875706214696h-0.39291494845360825c-0.009440721649484535,-0.18726553672316384,0.017443298969072166,-0.4595,0.19844072164948454,-0.6972542372881356l0.00009793814432989691,0.00021468926553672315c0.10855927835051547,-0.14261016949152544,0.2513453608247423,-0.2447401129943503,0.40947938144329893,-0.3003559322033898h0.3878608247422681z";

const cards = [
  {
    tone: "sand" as const,
    clipId: "leaf-service-1",
    clip: LEAF_1,
    tall: false,
    heading: "Have a project?",
    copy: "Submit pictures and some measurements and we'll come back with ballpark pricing — the cut-to-the-chase quote you can get from your lawn chair.",
    cta: "Start your project quote",
    image: images.contractors,
    alt: "Belgard paving stone patio supplied by The Rusty Shovel",
  },
  {
    tone: "sky" as const,
    clipId: "leaf-service-2",
    clip: LEAF_2,
    tall: true,
    heading: "Need sprinklers?",
    copy: "We make it easy to do it yourself. Send us a scale drawing of your yard and our team designs the system, quotes it, and packages it up with instructions.",
    cta: "Start your DIY sprinkler quote",
    image: images.diy,
    alt: "DIY underground sprinkler system from The Rusty Shovel",
  },
];

export function ServiceCards() {
  return (
    <section className="relative z-10 -mt-24">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 lg:flex-row lg:px-8">
        {cards.map((card) => (
          <article
            key={card.heading}
            className={`relative flex min-h-[17rem] w-full items-stretch overflow-hidden rounded-[0.2rem] lg:w-1/2 lg:max-w-[50rem] ${
              card.tone === "sand" ? "bg-sand" : "bg-sky"
            }`}
          >
            <div className="flex max-w-[60%] flex-col items-start justify-start gap-5 p-8 lg:p-10">
              <SplitHeading
                text={card.heading}
                className="display text-forest max-w-[16ch] text-[1.9rem] lg:text-[2.6rem]"
              />
              <p className="text-forest max-w-[34ch] text-[0.95rem] leading-relaxed">{card.copy}</p>
              <div className="flex flex-1 items-end">
                <TextCta label={card.cta} to="/what-we-do" />
              </div>
            </div>

            <div className="relative ml-auto max-w-[40%] flex-none self-stretch">
              <div
                className={`relative z-[2] aspect-square flex-none ${card.tall ? "h-[120%]" : "h-full"}`}
                style={{ clipPath: `url(#${card.clipId})` }}
              >
                <RevealImage
                  src={card.image}
                  alt={card.alt}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <svg width="0" height="0" aria-hidden="true" className="absolute">
                <defs>
                  <clipPath id={card.clipId} clipPathUnits="objectBoundingBox">
                    <path d={card.clip} />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
