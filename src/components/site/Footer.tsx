import { Mail } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site-data";
import { Reveal } from "./motion-primitives";
import type { SiteRoute } from "./Header";

const explore: { label: string; to: SiteRoute }[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Expertise", to: "/expertise" },
  { label: "Projects", to: "/projects" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

const projectLinks: { label: string; to: SiteRoute }[] = [
  { label: "Geographical location", to: "/locations" },
  { label: "Selected projects", to: "/projects" },
  { label: "Partial list of projects", to: "/project-list" },
];

export function Footer() {
  return (
    <footer className="bg-cream-deep pt-20 pb-10">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <Reveal>
          <p className="eyebrow text-forest">Explore</p>
          <ul className="mt-6 flex flex-col gap-1">
            {explore.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="display text-forest inline-block text-[1.8rem] transition-transform duration-300 hover:translate-x-2 lg:text-[2.2rem]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow text-forest">Beirut studio</p>
          <address className="mt-6 text-[0.95rem] leading-relaxed not-italic">
            {site.name}
            <br />
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            {site.address.line3}
            <br />
            {site.address.city}
          </address>
          <p className="mt-5 text-[0.95rem]">T {site.phone}</p>
          <p className="text-[0.95rem]">F {site.fax}</p>

          <p className="eyebrow text-forest mt-10">Email the studio</p>
          <a href={`mailto:${site.email}`} className="group mt-5 flex items-center gap-3">
            <span className="bg-leaf text-forest-deep flex h-11 w-11 items-center justify-center rounded-full">
              <Mail className="h-4.5 w-4.5" strokeWidth={2.5} />
            </span>
            <span className="eyebrow text-forest group-hover:underline">{site.email}</span>
          </a>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="eyebrow text-forest">Projects</p>
          <ul className="mt-6 flex flex-col gap-3">
            {projectLinks.map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="text-[0.95rem] hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="eyebrow text-forest mt-10">The practice</p>
          <p className="mt-5 text-[0.95rem] leading-relaxed">
            Landscape architecture, environmental planning and urban design.
            <br />
            Founded {site.founded}, Beirut.
          </p>
        </Reveal>
      </div>

      <div className="border-forest/15 mx-auto mt-16 flex max-w-[1440px] flex-col gap-3 border-t px-6 pt-8 text-[0.8rem] lg:flex-row lg:justify-between lg:px-8">
        <p>
          © {new Date().getFullYear()} {site.name.toUpperCase()}
        </p>
        <p>Copyrighted material may not be reproduced without the written consent of its owner.</p>
      </div>
    </footer>
  );
}
