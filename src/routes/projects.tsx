import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { type Project, type ProjectType, projects } from "@/data/projects";
import { ProjectStats } from "@/components/project-stats";
import { CategoryFilter, type FilterValue } from "@/components/category-filter";
import { ProjectCard } from "@/components/project-card";
import { ProjectDetailDialog } from "@/components/project-detail-dialog";
import { SearchBar } from "@/components/search-bar";
import { TechFilter } from "@/components/tech-filter";
import {
  FilterSidebar,
  FilterTrigger,
  FilterSection,
  FilterChipGroup,
  SortRadioGroup,
} from "@/components/filter-sidebar";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Proyek — Muhammad Luthfi Abdillah" },
      {
        name: "description",
        content: `Portofolio ${projects.length} proyek lintas Web, Mobile, UI/UX, Aplikasi, dan Ekstensi Browser karya Muhammad Luthfi Abdillah.`,
      },
      { property: "og:title", content: "Proyek — Muhammad Luthfi Abdillah" },
      {
        property: "og:description",
        content: `${projects.length} proyek: Web, Mobile, UI/UX, Aplikasi, Ekstensi.`,
      },
    ],
  }),
  loader: () => projects,
  component: ProjectsPage,
});

type SortOption = "newest" | "oldest" | "az";

const TYPE_OPTIONS: { value: ProjectType; id: string; en: string }[] = [
  { value: "internship", id: "Magang", en: "Internship" },
  { value: "freelance", id: "Freelance", en: "Freelance" },
  { value: "personal", id: "Personal", en: "Personal" },
  { value: "competition", id: "Kompetisi", en: "Competition" },
  { value: "academic", id: "Akademik", en: "Academic" },
];

const TECH_ALIASES: Record<string, string> = {
  "react.js": "React",
  "scikit-learn": "scikit-learn",
  "camera/face capture": "Face Capture",
};

function normTech(t: string): string {
  return TECH_ALIASES[t.toLowerCase()] ?? t;
}

function projectTech(p: Project): string[] {
  return [...new Set(p.techStack.map(normTech))];
}

function parseYear(period: string): number {
  const match = period.match(/\d{4}/g);
  if (!match) return 0;
  return parseInt(match[match.length - 1], 10);
}

function matchesSearch(p: Project, q: string): boolean {
  if (!q) return true;
  const lower = q.toLowerCase();
  return (
    p.title.toLowerCase().includes(lower) ||
    p.shortDesc.id.toLowerCase().includes(lower) ||
    p.shortDesc.en.toLowerCase().includes(lower) ||
    p.partner.toLowerCase().includes(lower) ||
    p.techStack.some((t) => t.toLowerCase().includes(lower)) ||
    p.subcategories.some((s) => s.toLowerCase().includes(lower))
  );
}

function ProjectsPage() {
  const loadedProjects = Route.useLoaderData();
  const { language } = useLanguage();
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  // Search & Filter state
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sort, setSort] = useState<SortOption>("newest");
  const [typeFilter, setTypeFilter] = useState<ProjectType[]>([]);
  const [techFilter, setTechFilter] = useState<string[]>([]);

  // Tech counts are contextual: only projects in the active category tab.
  const techCounts = useMemo(() => {
    const acc: Record<string, number> = {};
    for (const p of loadedProjects) {
      if (filter !== "all" && p.category !== filter) continue;
      for (const t of projectTech(p)) acc[t] = (acc[t] ?? 0) + 1;
    }
    return acc;
  }, [loadedProjects, filter]);

  const activeFilterCount = typeFilter.length + techFilter.length + (sort !== "newest" ? 1 : 0);

  const counts = useMemo<Record<FilterValue, number>>(
    () => ({
      all: loadedProjects.length,
      web: loadedProjects.filter((p) => p.category === "web").length,
      mobile: loadedProjects.filter((p) => p.category === "mobile").length,
      uiux: loadedProjects.filter((p) => p.category === "uiux").length,
      app: loadedProjects.filter((p) => p.category === "app").length,
      extension: loadedProjects.filter((p) => p.category === "extension").length,
    }),
    [loadedProjects],
  );

  const filtered = useMemo(() => {
    let list =
      filter === "all" ? [...loadedProjects] : loadedProjects.filter((p) => p.category === filter);
    if (search.trim()) list = list.filter((p) => matchesSearch(p, search.trim()));
    if (typeFilter.length > 0) list = list.filter((p) => typeFilter.includes(p.type));
    if (techFilter.length > 0)
      list = list.filter((p) => {
        const tech = projectTech(p);
        return techFilter.some((t) => tech.includes(t));
      });
    if (sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === "oldest") list.sort((a, b) => parseYear(a.period) - parseYear(b.period));
    else list.sort((a, b) => parseYear(b.period) - parseYear(a.period));
    return list;
  }, [loadedProjects, filter, search, typeFilter, techFilter, sort]);

  function resetFilters() {
    setSort("newest");
    setTypeFilter([]);
    setTechFilter([]);
  }

  function toggleType(v: ProjectType) {
    setTypeFilter((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]));
  }

  function toggleTech(v: string) {
    setTechFilter((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]));
  }

  return (
    <div className="mx-auto max-w-6xl py-6 sm:py-10 md:py-14">
      {/* Hero */}
      <header className="mb-6 sm:mb-8 text-center">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-accent">
          {tr("Portofolio", "Portfolio", language)}
        </p>
        <h1 className="mt-2 sm:mt-3 text-balance font-display text-fluid-title font-bold tracking-tight text-foreground">
          {tr("Proyek", "Projects", language)}
        </h1>
        <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-pretty text-sm sm:text-base text-muted-foreground">
          {tr(
            "Kumpulan karya lintas Web, Mobile, UI/UX, Aplikasi, dan Ekstensi Browser, mulai dari magang, freelance, kompetisi, hingga proyek personal.",
            "Selected work across Web, Mobile, UI/UX, Desktop Apps, and Browser Extensions from internships, freelance, competitions, and personal builds.",
            language,
          )}
        </p>
      </header>

      {/* Stat cards */}
      <ProjectStats projects={loadedProjects} />

      {/* Category tabs */}
      <div className="mt-6 sm:mt-8 mb-4">
        <CategoryFilter value={filter} onChange={setFilter} counts={counts} />
      </div>

      {/* Search + Filter toolbar */}
      <div className="mb-6 flex items-center gap-2">
        <SearchBar
          value={search}
          onChange={setSearch}
          language={language}
          placeholder={{
            id: "Cari proyek, tech stack, atau mitra...",
            en: "Search projects, tech stack, or partners...",
          }}
        />
        <FilterTrigger
          onClick={() => setSidebarOpen(true)}
          activeCount={activeFilterCount}
          language={language}
          expanded={sidebarOpen}
        />
      </div>

      {/* Result count */}
      {(search || activeFilterCount > 0) && (
        <p className="mb-4 text-sm tabular-nums text-muted-foreground">
          {tr(`${filtered.length} proyek ditemukan`, `${filtered.length} projects found`, language)}
        </p>
      )}

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} onClick={() => setSelected(p)} />
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-2xl border border-dashed py-14 text-center text-sm text-muted-foreground">
          {tr("Tidak ada proyek yang cocok.", "No matching projects found.", language)}
        </div>
      )}

      <ProjectDetailDialog project={selected} onClose={() => setSelected(null)} />

      {/* Filter Sidebar */}
      <FilterSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        language={language}
        onReset={resetFilters}
        activeCount={activeFilterCount}
      >
        <FilterSection label={tr("Urutkan", "Sort by", language)}>
          <SortRadioGroup
            selected={sort}
            onSelect={(v) => setSort(v as SortOption)}
            ariaLabel={tr("Opsi pengurutan", "Sort options", language)}
            options={[
              { value: "newest", label: tr("Terbaru", "Newest first", language) },
              { value: "oldest", label: tr("Terlama", "Oldest first", language) },
              { value: "az", label: tr("A – Z", "A – Z", language) },
            ]}
          />
        </FilterSection>

        <FilterSection label={tr("Tipe Proyek", "Project Type", language)}>
          <FilterChipGroup
            options={TYPE_OPTIONS.map((o) => ({
              value: o.value,
              label: tr(o.id, o.en, language),
            }))}
            selected={typeFilter}
            onToggle={(v) => toggleType(v as ProjectType)}
          />
        </FilterSection>

        <FilterSection label={tr("Tech Stack", "Tech Stack", language)}>
          <TechFilter
            counts={techCounts}
            selected={techFilter}
            onToggle={toggleTech}
            language={language}
          />
        </FilterSection>
      </FilterSidebar>
    </div>
  );
}
