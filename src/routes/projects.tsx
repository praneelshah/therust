import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { Geography } from "@/components/site/Geography";
import { CtaBand } from "@/components/site/CtaBand";
import { SlideIn, RevealImage } from "@/components/site/motion-primitives";
import { categories, images, projects } from "@/lib/site-data";

const title = "Selected Projects | Francis Landscapes";
const description =
  "Selected landscape architecture projects by Francis Landscapes across Lebanon, Saudi Arabia, Qatar, Jordan, Kuwait, the UAE, Algeria and beyond.";

type ProjectSearch = { category?: string };

export const Route = createFileRoute("/projects")({
  validateSearch: (search: Record<string, unknown>): ProjectSearch => {
    const category = search["category"];
    return typeof category === "string" && category ? { category } : {};
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.projects },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.projects },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { category } = Route.useSearch();
  const navigate = useNavigate({ from: "/projects" });

  const visible = category ? projects.filter((p) => p.category === category) : projects;

  const setCategory = (next?: string) =>
    navigate({ search: next ? { category: next } : {}, resetScroll: false });

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <main>
        <PageHero
          eyebrow="Selected projects"
          title="Work across three continents"
          intro="Urban design, mountain and beach resorts, public parks, hotels, university campuses and office buildings, as well as state-of-the-art residences, palaces and government buildings."
          image={images.projects}
        />

        <section id="projects" className="mx-auto max-w-[1440px] px-6 py-24 lg:px-8 lg:py-32">
          <div className="flex flex-wrap items-center gap-2">
            <FilterChip active={!category} onClick={() => setCategory(undefined)}>
              All ({projects.length})
            </FilterChip>
            {categories.map((c) => (
              <FilterChip
                key={c.name}
                active={category === c.name}
                onClick={() => setCategory(c.name)}
              >
                {c.name} ({c.count})
              </FilterChip>
            ))}
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-14">
            {visible.map((project, i) => (
              <SlideIn key={project.slug} index={i % 3}>
                <Link
                  to="/project/$slug"
                  params={{ slug: project.slug }}
                  className="group block h-full"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <RevealImage
                      src={project.cover}
                      alt={`${project.name} — ${project.location}`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h2 className="display text-forest mt-6 max-w-[26ch] text-[1.6rem] tracking-[-0.02em] lg:text-[1.9rem]">
                    {project.name}
                  </h2>
                  <p className="text-forest/70 mt-2 text-[0.9rem]">
                    {[project.location, project.completion].filter(Boolean).join(" · ")}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {[project.category, project.area].filter(Boolean).map((tag) => (
                      <li
                        key={tag}
                        className="border-forest/20 text-forest rounded-full border px-3 py-1 text-[0.75rem] tracking-[0.08em] uppercase"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </Link>
              </SlideIn>
            ))}
          </div>

          <div className="mt-20 flex flex-wrap gap-6">
            <Link
              to="/locations"
              className="eyebrow text-forest border-forest/25 hover:border-forest border-b pb-1 transition-colors"
            >
              Geographical location
            </Link>
            <Link
              to="/project-list"
              className="eyebrow text-forest border-forest/25 hover:border-forest border-b pb-1 transition-colors"
            >
              Partial list of projects
            </Link>
          </div>
        </section>

        <Geography />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`eyebrow rounded-full px-4 py-2 transition-colors ${
        active ? "bg-forest text-paper" : "border-forest/20 text-forest hover:bg-paper border"
      }`}
    >
      {children}
    </button>
  );
}
