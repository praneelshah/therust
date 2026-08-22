import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, Phone, Printer } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { SlideIn } from "@/components/site/motion-primitives";
import { categories, credits, images, site } from "@/lib/site-data";

const title = "Contact Francis Landscapes — Beirut, Lebanon";
const description = `Contact the Francis Landscapes studio in Sin El Fil, Beirut. T ${site.phone} · ${site.email}`;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.contact },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.contact },
    ],
  }),
  component: ContactPage,
});

const enquiryTypes = [...categories.map((c) => c.name), "Something else"];

const fieldClass =
  "border-forest/25 text-forest placeholder:text-forest/45 focus:border-forest w-full border-b bg-transparent px-0 py-3 text-[1rem] outline-none transition-colors";

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    type: enquiryTypes[0]!,
    message: "",
  });

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Project type: ${form.type}`,
      "",
      form.message,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Project enquiry — ${form.name || "Website"}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main>
        <PageHero
          eyebrow="Contact us"
          title="Tell us about the site"
          intro="Location, programme, area and what the space needs to do. We'll come back to you with how we'd approach it."
          image={images.contact}
        />

        <section id="contact" className="mx-auto max-w-[1440px] px-6 py-24 lg:px-8 lg:py-32">
          <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
            <SlideIn>
              <h2 className="display text-forest text-[2.2rem] lg:text-[2.8rem]">
                Send us your project details
              </h2>

              {sent ? (
                <p className="bg-paper text-forest mt-10 p-8 text-[1rem] leading-relaxed">
                  Thanks — your email client should have opened with the enquiry ready to send. If
                  it didn't, email us directly at {site.email}.
                </p>
              ) : null}

              <form onSubmit={handleSubmit} className="mt-10 grid gap-8 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="eyebrow text-forest">Your name</span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => set("name")(e.target.value)}
                    className={fieldClass}
                    placeholder="Full name"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="eyebrow text-forest">Company</span>
                  <input
                    value={form.company}
                    onChange={(e) => set("company")(e.target.value)}
                    className={fieldClass}
                    placeholder="Optional"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="eyebrow text-forest">Email</span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => set("email")(e.target.value)}
                    className={fieldClass}
                    placeholder="you@company.com"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="eyebrow text-forest">Phone</span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set("phone")(e.target.value)}
                    className={fieldClass}
                    placeholder="+961 …"
                  />
                </label>
                <label className="flex flex-col gap-2 sm:col-span-2">
                  <span className="eyebrow text-forest">Project type</span>
                  <select
                    value={form.type}
                    onChange={(e) => set("type")(e.target.value)}
                    className={fieldClass}
                  >
                    {enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-2 sm:col-span-2">
                  <span className="eyebrow text-forest">About the project</span>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => set("message")(e.target.value)}
                    className={`${fieldClass} resize-none`}
                    placeholder="Location, area, programme, timing…"
                  />
                </label>

                <button type="submit" className="group flex items-center gap-1.5 sm:col-span-2">
                  <span className="eyebrow bg-leaf text-forest-deep group-hover:bg-forest group-hover:text-paper rounded-full px-5 py-3 transition-colors">
                    Send enquiry
                  </span>
                  <span className="bg-forest text-paper flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight className="h-4.5 w-4.5" strokeWidth={2.5} />
                  </span>
                </button>
              </form>
            </SlideIn>

            <SlideIn index={1}>
              <div className="bg-paper p-8 lg:p-10">
                <p className="eyebrow text-forest">Studio</p>
                <div className="mt-8 flex flex-col gap-8">
                  <div className="flex gap-4">
                    <MapPin className="text-leaf h-5 w-5 shrink-0" strokeWidth={2.5} />
                    <address className="text-[0.95rem] leading-relaxed not-italic">
                      {site.address.line1}
                      <br />
                      {site.address.line2}
                      <br />
                      {site.address.line3}
                      <br />
                      {site.address.city}
                    </address>
                  </div>
                  <a
                    href={`tel:${site.phoneHref.replace(/\s/g, "")}`}
                    className="flex items-center gap-4 hover:underline"
                  >
                    <Phone className="text-leaf h-5 w-5 shrink-0" strokeWidth={2.5} />
                    <span className="text-[0.95rem]">T {site.phone}</span>
                  </a>
                  <div className="flex items-center gap-4">
                    <Printer className="text-leaf h-5 w-5 shrink-0" strokeWidth={2.5} />
                    <span className="text-[0.95rem]">F {site.fax}</span>
                  </div>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-4 hover:underline"
                  >
                    <Mail className="text-leaf h-5 w-5 shrink-0" strokeWidth={2.5} />
                    <span className="text-[0.95rem] break-all">{site.email}</span>
                  </a>
                </div>

                <p className="eyebrow text-forest mt-12">Credits</p>
                <dl className="mt-5 flex flex-col gap-4 text-[0.9rem] leading-relaxed">
                  <div>
                    <dt className="text-forest/55">Photography</dt>
                    <dd>{credits.photography.join(", ")}</dd>
                  </div>
                  <div>
                    <dt className="text-forest/55">Copywriting</dt>
                    <dd>{credits.copywriting.join(", ")}</dd>
                  </div>
                </dl>

                <p className="eyebrow text-forest mt-12">Copyright</p>
                <p className="text-forest/70 mt-5 text-[0.85rem] leading-relaxed">
                  {credits.copyright}
                </p>
              </div>
            </SlideIn>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
