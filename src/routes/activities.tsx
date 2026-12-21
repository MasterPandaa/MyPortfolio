import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { type ActivityItem, activityItems, getPopularKeywords } from "@/data/activities";
import { ActivityCard } from "@/components/activity-card";
import { ActivityLightbox } from "@/components/activity-lightbox";
import { SearchBar } from "@/components/search-bar";
import {
  FilterSidebar,
  FilterTrigger,
  FilterSection,
  FilterChipGroup,
  SortRadioGroup,
} from "@/components/filter-sidebar";

export const Route = createFileRoute("/activities")({
  head: () => ({
    meta: [
      { title: "Aktivitas — Muhammad Luthfi Abdillah" },
      {
        name: "description",
        content: "Galeri momen akademik, pengabdian masyarakat, magang, dan kompetisi.",
      },
      { property: "og:title", content: "Aktivitas — Muhammad Luthfi Abdillah" },
      {
        property: "og:description",
        content: "Galeri foto kegiatan dan momen.",
      },
    ],
  }),
  loader: () => activityItems,
  component: ActivitiesPage,
});

type SortOption = "default" | "az";

function matchesSearch(i: ActivityItem, q: string): boolean {
  if (!q) return true;
  const lower = q.toLowerCase();
  return (
    i.keywords.some((k) => k.toLowerCase().includes(lower)) ||
    i.alt.id.toLowerCase().includes(lower) ||
    i.alt.en.toLowerCase().includes(lower)
  );
}

function ActivitiesPage() {
  const loadedItems = Route.useLoaderData();
  const { language } = useLanguage();
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sort, setSort] = useState<SortOption>("default");
  const [keywordFilter, setKeywordFilter] = useState<string[]>([]);

  const popular = useMemo(() => getPopularKeywords(loadedItems, 12), [loadedItems]);
  const activeFilterCount = keywordFilter.length + (sort !== "default" ? 1 : 0);

  const [selected, setSelected] = useState<ActivityItem | null>(null);

  const current = useMemo(() => {
    let list = [...loadedItems];
    if (search.trim()) list = list.filter((i) => matchesSearch(i, search.trim()));
    if (keywordFilter.length > 0)
      list = list.filter((i) => keywordFilter.some((k) => i.keywords.includes(k)));
    if (sort === "az") list.sort((a, b) => a.alt.id.localeCompare(b.alt.id));
    return list;
  }, [loadedItems, search, keywordFilter, sort]);

  function resetFilters() {
    setSort("default");
    setKeywordFilter([]);
  }

  function toggleKeyword(v: string) {
    setKeywordFilter((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]));
  }

  return (
    <div className="mx-auto max-w-6xl py-6 sm:py-10 md:py-14">
      {/* Hero */}
      <header className="mb-6 sm:mb-8 text-center">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-accent">
          {tr("Aktivitas", "Activities", language)}
        </p>
        <h1 className="mt-2 sm:mt-3 text-balance font-display text-fluid-title font-bold tracking-tight text-foreground">
          {tr("Momen & Kegiatan", "Moments & Activities", language)}
        </h1>
        <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-pretty text-sm sm:text-base text-muted-foreground">
          {tr(
            "Dokumentasi kegiatan akademik, pengabdian masyarakat, magang, dan kompetisi.",
            "Highlights from academic milestones, community service, internships, and competitions.",
            language,
          )}
        </p>
      </header>

      {/* Search + Filter toolbar */}
      <div className="mt-6 sm:mt-8 mb-6 flex items-center gap-2">
        <SearchBar
          value={search}
          onChange={setSearch}
          language={language}
          placeholder={{
            id: "Cari aktivitas atau kata kunci...",
            en: "Search activities or keywords...",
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
          {tr(`${current.length} foto ditemukan`, `${current.length} photos found`, language)}
        </p>
      )}

      {/* Masonry */}
      {current.length > 0 ? (
        <div className="columns-1 min-[400px]:columns-2 gap-3 sm:columns-3 lg:columns-4 xl:columns-5">
          {current.map((i) => (
            <ActivityCard key={i.id} item={i} onClick={() => setSelected(i)} />
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-2xl border border-dashed py-14 text-center text-sm text-muted-foreground">
          {tr("Tidak ada foto yang cocok.", "No matching photos found.", language)}
        </div>
      )}

      <ActivityLightbox item={selected} onClose={() => setSelected(null)} />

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
              { value: "default", label: tr("Default", "Default", language) },
              { value: "az", label: "A – Z" },
            ]}
          />
        </FilterSection>

        <FilterSection label={tr("Kata Kunci", "Keywords", language)}>
          <FilterChipGroup
            options={popular.map((k) => ({ value: k, label: k }))}
            selected={keywordFilter}
            onToggle={toggleKeyword}
          />
        </FilterSection>
      </FilterSidebar>
    </div>
  );
}
