import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";

/** Every top-level page the site links to. */
export type SiteRoute =
  | "/"
  | "/about"
  | "/expertise"
  | "/projects"
  | "/gallery"
  | "/locations"
  | "/project-list"
  | "/contact";

const nav: { label: string; to: SiteRoute }[] = [
  { label: "About", to: "/about" },
  { label: "Expertise", to: "/expertise" },
  { label: "Projects", to: "/projects" },
  { label: "Gallery", to: "/gallery" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-0 z-50 bg-transparent transition-colors duration-500"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="Francis Landscapes home">
          <Landmark />
          <span className="display text-paper text-[1.15rem] leading-[0.85] tracking-[-0.03em]">
            Francis
            <br />
            Landscapes
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              activeProps={{ className: "opacity-70" }}
              className="eyebrow text-paper/95 flex items-center gap-1.5 transition-opacity hover:opacity-70"
            >
              {item.label}
            </Link>
          ))}
          <PillCta label="Contact us" />
        </nav>

        <button
          className="text-paper lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className={`h-px transition-colors ${scrolled ? "bg-paper/0" : "bg-paper/25"}`} />
      </div>

      {open ? (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="bg-forest-deep overflow-hidden lg:hidden"
        >
          <div className="flex flex-col gap-4 px-6 py-6">
            {nav.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="display text-paper text-2xl"
              >
                {item.label}
              </Link>
            ))}

            <PillCta label="Contact us" />
          </div>
        </motion.div>
      ) : null}
    </motion.header>
  );
}

export function PillCta({
  label,
  tone = "leaf",
  to = "/contact",
}: {
  label: string;
  tone?: "leaf" | "paper";
  to?: SiteRoute;
}) {
  return (
    <Link to={to} className="group flex items-center gap-1.5">
      <span
        className={`eyebrow rounded-full px-5 py-3 transition-colors ${
          tone === "leaf"
            ? "bg-leaf text-forest-deep group-hover:bg-paper"
            : "bg-paper text-forest-deep group-hover:bg-leaf"
        }`}
      >
        {label}
      </span>
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1 ${
          tone === "leaf" ? "bg-paper text-forest-deep" : "bg-leaf text-forest-deep"
        }`}
      >
        <ArrowRight className="h-4.5 w-4.5" strokeWidth={2.5} />
      </span>
    </Link>
  );
}

export function TextCta({ label, to = "/projects" }: { label: string; to?: SiteRoute }) {
  return (
    <Link to={to} className="eyebrow text-forest group inline-flex items-center gap-2">
      {label}
      <span className="text-leaf transition-transform duration-300 group-hover:translate-x-1.5">
        <ArrowRight className="h-4 w-4" strokeWidth={3} />
      </span>
    </Link>
  );
}

/**
 * Wordmark: a planted terrace stepping down to water — the section the firm's
 * work returns to again and again.
 */
function Landmark() {
  return (
    <svg width="40" height="44" viewBox="0 0 40 44" fill="none" aria-hidden="true">
      <path d="M6 8h28v6H6z" fill="currentColor" className="text-paper" />
      <path d="M10 18h20v6H10z" fill="currentColor" className="text-leaf" />
      <path d="M14 28h12v6H14z" fill="currentColor" className="text-paper" />
      <path d="M4 38h32" stroke="currentColor" strokeWidth="2.5" className="text-leaf" />
    </svg>
  );
}
