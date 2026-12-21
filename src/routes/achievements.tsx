import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useLanguage, t as tr } from "@/contexts/language-context";
import {
  type AchievementItem,
  type AchievementCategory,
  achievementItems,
} from "@/data/achievements";
import { AchievementStats } from "@/components/achievement-stats";
import { AchievementListItem } from "@/components/achievement-list-item";
import { AchievementDetailDialog } from "@/components/achievement-detail-dialog";
import { PillTabs } from "@/components/pill-tabs";
import { SearchBar } from "@/components/search-bar";
import {
  FilterSidebar,
  FilterTrigger,
  FilterSection,
  FilterChipGroup,
  SortRadioGroup,
} from "@/components/filter-sidebar";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Pencapaian — Muhammad Luthfi Abdillah" },
      {
        name: "description",
        content:
          "Sertifikasi profesi, penghargaan kompetitif, dan publikasi ilmiah karya Muhammad Luthfi Abdillah.",
      },
      { property: "og:title", content: "Pencapaian — Muhammad Luthfi Abdillah" },
      {
        property: "og:description",
        content: "Sertifikasi, penghargaan, dan publikasi ilmiah.",
      },
    ],
  }),
  loader: () => achievementItems,
  component: AchievementsPage,
});

type TabValue = "all" | AchievementCategory;
type SortOption = "newest" | "oldest" | "az";

const tabOptions: { value: TabValue; id: string; en: string }[] = [
  { value: "all", id: "Semua", en: "All" },
  { value: "certification", id: "Sertifikasi", en: "Certifications" },
  { value: "award", id: "Penghargaan", en: "Awards" },
  { value: "publication", id: "Publikasi", en: "Publications" },
];

function matchesSearch(i: AchievementItem, q: string): boolean {
  if (!q) return true;
  const lower = q.toLowerCase();
  return (
    i.title.toLowerCase().includes(lower) ||
    i.subtitle.id.toLowerCase().includes(lower) ||
    i.subtitle.en.toLowerCase().includes(lower) ||
    i.keywords.some((k) => k.toLowerCase().includes(lower)) ||
    (i.issuer?.toLowerCase().includes(lower) ?? false) ||
    (i.journal?.toLowerCase().includes(lower) ?? false)
  );
}

function AchievementsPage() {
  const loadedItems = Route.useLoaderData();
  const { language } = useLanguage();
  const [tab, setTab] = useState<TabValue>("all");
  const [selected, setSelected] = useState<AchievementItem | null>(null);

  // Search & filter
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sort, setSort] = useState<SortOption>("newest");
  const [yearFilter, setYearFilter] = useState<number[]>([]);
  const [issuerFilter, setIssuerFilter] = useState<string[]>([]);

  const activeFilterCount = yearFilter.length + issuerFilter.length + (sort !== "newest" ? 1 : 0);

  const ALL_YEARS = useMemo(() => {
    return [...new Set(loadedItems.map((i) => i.year))].sort((a, b) => b - a);
  }, [loadedItems]);

  const ALL_ISSUERS = useMemo(() => {
    return [...new Set(loadedItems.map((i) => i.issuer).filter(Boolean) as string[])].sort();
  }, [loadedItems]);

  const counts = useMemo<Record<TabValue, number>>(
    () => ({
      all: loadedItems.length,
      certification: loadedItems.filter((i) => i.category === "certification").length,
      award: loadedItems.filter((i) => i.category === "award").length,
      publication: loadedItems.filter((i) => i.category === "publication").length,
    }),
    [loadedItems],
  );

  const current = useMemo(() => {
    let list = tab === "all" ? [...loadedItems] : loadedItems.filter((i) => i.category === tab);
    if (search.trim()) list = list.filter((i) => matchesSearch(i, search.trim()));
    if (yearFilter.length > 0) list = list.filter((i) => yearFilter.includes(i.year));
    if (issuerFilter.length > 0)
      list = list.filter((i) => i.issuer && issuerFilter.includes(i.issuer));
    if (sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === "oldest") list.sort((a, b) => a.year - b.year);
    else list.sort((a, b) => b.year - a.year);
    return list;
  }, [loadedItems, tab, search, yearFilter, issuerFilter, sort]);

  function resetFilters() {
    setSort("newest");
    setYearFilter([]);
    setIssuerFilter([]);
  }

  function toggleYear(v: number) {
    setYearFilter((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]));
  }

  function toggleIssuer(v: string) {
    setIssuerFilter((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]));
  }

  return (
    <div className="mx-auto max-w-6xl py-6 sm:py-10 md:py-14">
      {/* Hero */}
      <header className="mb-6 sm:mb-8 text-center">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-accent">
          {tr("Pencapaian", "Achievements", language)}
        </p>
        <h1 className="mt-2 sm:mt-3 text-balance font-display text-fluid-title font-bold tracking-tight text-foreground">
          {tr(
            "Sertifikasi, Penghargaan, dan Publikasi",
            "Certifications, Awards, and Publications",
            language,
          )}
        </h1>
        <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-pretty text-sm sm:text-base text-muted-foreground">
          {tr(
            "Sertifikasi resmi, prestasi kompetisi, serta publikasi riset dan pengabdian masyarakat.",
            "Official certifications, competition awards, research papers, and community service publications.",
            language,
          )}
        </p>
      </header>

      {/* Stat cards */}
      <AchievementStats items={loadedItems} />

      {/* Pill tabs */}
      <div className="mt-6 sm:mt-8 mb-4">
        <PillTabs
          ariaLabel={tr("Filter kategori pencapaian", "Filter achievement categories", language)}
          value={tab}
          onChange={setTab}
          options={tabOptions.map((opt) => ({
            value: opt.value,
            label: tr(opt.id, opt.en, language),
            count: counts[opt.value],
          }))}
        />
      </div>

      {/* Search + Filter toolbar */}
      <div className="mb-6 flex items-center gap-2">
        <SearchBar
          value={search}
          onChange={setSearch}
          language={language}
          placeholder={{
            id: "Cari sertifikat, penghargaan, atau publikasi...",
            en: "Search certificates, awards, or publications...",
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
          {tr(`${current.length} item ditemukan`, `${current.length} items found`, language)}
        </p>
      )}

      {/* List */}
      {current.length > 0 ? (
        <div className="flex flex-col gap-3">
          {current.map((i) => (
            <AchievementListItem key={i.id} item={i} onClick={() => setSelected(i)} />
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-2xl border border-dashed py-14 text-center text-sm text-muted-foreground">
          {tr("Tidak ada item yang cocok.", "No matching items found.", language)}
        </div>
      )}

      <AchievementDetailDialog item={selected} onClose={() => setSelected(null)} />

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
              { value: "az", label: "A – Z" },
            ]}
          />
        </FilterSection>

        <FilterSection label={tr("Tahun", "Year", language)}>
          <FilterChipGroup
            options={ALL_YEARS.map((y) => ({ value: String(y), label: String(y) }))}
            selected={yearFilter.map(String)}
            onToggle={(v) => toggleYear(Number(v))}
          />
        </FilterSection>

        {ALL_ISSUERS.length > 0 && (
          <FilterSection label={tr("Penerbit / Penyelenggara", "Issuer / Organizer", language)}>
            <FilterChipGroup
              options={ALL_ISSUERS.map((s) => ({ value: s, label: s }))}
              selected={issuerFilter}
              onToggle={toggleIssuer}
            />
          </FilterSection>
        )}
      </FilterSidebar>
    </div>
  );
}
