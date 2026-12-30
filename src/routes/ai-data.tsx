import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { type AiItem, type AiCategory, type AiStatus, statusMeta, aiItems } from "@/data/ai-data";
import { AiStats } from "@/components/ai-stats";
import { AiListItem } from "@/components/ai-list-item";
import { AiDetailDialog } from "@/components/ai-detail-dialog";
import { PillTabs } from "@/components/pill-tabs";
import { SearchBar } from "@/components/search-bar";
import {
  FilterSidebar,
  FilterTrigger,
  FilterSection,
  FilterChipGroup,
  SortRadioGroup,
} from "@/components/filter-sidebar";

export const Route = createFileRoute("/ai-data")({
  head: () => ({
    meta: [
      { title: "AI & Data — Muhammad Luthfi Abdillah" },
      {
        name: "description",
        content:
          "Koleksi model machine learning, dataset publik, dan tools scraping karya Muhammad Luthfi Abdillah.",
      },
      { property: "og:title", content: "AI & Data — Muhammad Luthfi Abdillah" },
      {
        property: "og:description",
        content: "Model ML/DL, dataset publik, dan tools scraping.",
      },
    ],
  }),
  loader: () => aiItems,
  component: AiDataPage,
});

type SortOption = "az" | "za";

const tabOptions: { value: AiCategory; id: string; en: string }[] = [
  { value: "model", id: "Model", en: "Model" },
  { value: "dataset", id: "Dataset", en: "Dataset" },
  { value: "tool", id: "Tools", en: "Tools" },
];

const STATUS_OPTIONS: AiStatus[] = ["online", "maintenance", "archived", "offline"];

function matchesSearch(i: AiItem, q: string): boolean {
  if (!q) return true;
  const lower = q.toLowerCase();
  return (
    i.title.toLowerCase().includes(lower) ||
    i.description.id.toLowerCase().includes(lower) ||
    i.description.en.toLowerCase().includes(lower) ||
    i.keywords.some((k) => k.toLowerCase().includes(lower)) ||
    (i.domain?.toLowerCase().includes(lower) ?? false)
  );
}

function AiDataPage() {
  const loadedItems = Route.useLoaderData();
  const { language } = useLanguage();
  const [tab, setTab] = useState<AiCategory>("model");
  const [selected, setSelected] = useState<AiItem | null>(null);

  // Search & filter
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sort, setSort] = useState<SortOption>("az");
  const [statusFilter, setStatusFilter] = useState<AiStatus[]>([]);
  const [domainFilter, setDomainFilter] = useState<string[]>([]);

  const activeFilterCount = statusFilter.length + domainFilter.length + (sort !== "az" ? 1 : 0);

  const ALL_DOMAINS = useMemo(() => {
    return [...new Set(loadedItems.map((i) => i.domain).filter(Boolean) as string[])].sort();
  }, [loadedItems]);

  const byCat = useMemo(
    () => ({
      model: loadedItems.filter((i) => i.category === "model"),
      dataset: loadedItems.filter((i) => i.category === "dataset"),
      tool: loadedItems.filter((i) => i.category === "tool"),
    }),
    [loadedItems],
  );

  const current = useMemo(() => {
    let list = [...byCat[tab]];
    if (search.trim()) list = list.filter((i) => matchesSearch(i, search.trim()));
    if (statusFilter.length > 0) list = list.filter((i) => statusFilter.includes(i.status));
    if (domainFilter.length > 0)
      list = list.filter((i) => i.domain && domainFilter.some((d) => i.domain?.includes(d)));
    if (sort === "za") list.sort((a, b) => b.title.localeCompare(a.title));
    else list.sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [tab, search, statusFilter, domainFilter, sort, byCat]);

  function resetFilters() {
    setSort("az");
    setStatusFilter([]);
    setDomainFilter([]);
  }

  function toggleStatus(v: AiStatus) {
    setStatusFilter((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]));
  }

  function toggleDomain(v: string) {
    setDomainFilter((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]));
  }

  return (
    <div className="mx-auto max-w-6xl py-6 sm:py-10 md:py-14">
      {/* Hero */}
      <header className="mb-6 sm:mb-8 text-center">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-accent">
          {tr("Eksperimen", "Experiments", language)}
        </p>
        <h1 className="mt-2 sm:mt-3 text-balance font-display text-fluid-title font-bold tracking-tight text-foreground">
          {tr("AI & Data", "AI & Data", language)}
        </h1>
        <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-pretty text-sm sm:text-base text-muted-foreground">
          {tr(
            "Koleksi model machine learning, dataset publik hasil scraping, dan tools eksperimen di bidang NLP, deep learning, hingga sistem rekomendasi.",
            "A collection of machine learning models, public scraped datasets, and tools spanning NLP, deep learning, and recommendation systems.",
            language,
          )}
        </p>
      </header>

      {/* Stat cards */}
      <AiStats items={loadedItems} activeCategory={tab} onSelectCategory={setTab} />

      {/* Pill tabs */}
      <div className="mt-6 sm:mt-8 mb-4">
        <PillTabs
          ariaLabel={tr("Filter kategori AI & Data", "Filter AI & Data categories", language)}
          value={tab}
          onChange={setTab}
          options={tabOptions.map((opt) => ({
            value: opt.value,
            label: tr(opt.id, opt.en, language),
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
            id: "Cari model, dataset, atau kata kunci...",
            en: "Search models, datasets, or keywords...",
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
            <AiListItem key={i.id} item={i} onClick={() => setSelected(i)} />
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-2xl border border-dashed py-14 text-center text-sm text-muted-foreground">
          {tr("Tidak ada item yang cocok.", "No matching items found.", language)}
        </div>
      )}

      <AiDetailDialog item={selected} onClose={() => setSelected(null)} />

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
              { value: "az", label: "A – Z" },
              { value: "za", label: "Z – A" },
            ]}
          />
        </FilterSection>

        <FilterSection label={tr("Status", "Status", language)}>
          <FilterChipGroup
            options={STATUS_OPTIONS.map((s) => ({
              value: s,
              label: tr(statusMeta[s].id, statusMeta[s].en, language),
            }))}
            selected={statusFilter}
            onToggle={(v) => toggleStatus(v as AiStatus)}
          />
        </FilterSection>

        {ALL_DOMAINS.length > 0 && (
          <FilterSection label={tr("Domain", "Domain", language)}>
            <FilterChipGroup
              options={ALL_DOMAINS.map((d) => ({ value: d, label: d }))}
              selected={domainFilter}
              onToggle={toggleDomain}
            />
          </FilterSection>
        )}
      </FilterSidebar>
    </div>
  );
}
