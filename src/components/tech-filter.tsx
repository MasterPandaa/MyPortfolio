import { useMemo, useState } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { t as tr } from "@/contexts/language-context";
import type { Language } from "@/contexts/language-context";
import { FilterChipGroup } from "@/components/filter-sidebar";

const TOP_N = 10;

export function TechFilter({
  counts,
  selected,
  onToggle,
  language,
}: {
  /** tech name -> number of projects (in current category) */
  counts: Record<string, number>;
  selected: string[];
  onToggle: (v: string) => void;
  language: Language;
}) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState("");

  // Most used first; selected items always included so they never vanish.
  const sorted = useMemo(() => {
    const names = new Set([...Object.keys(counts), ...selected]);
    return [...names].sort((a, b) => (counts[b] ?? 0) - (counts[a] ?? 0) || a.localeCompare(b));
  }, [counts, selected]);

  const q = query.trim().toLowerCase();
  const visible = q
    ? sorted.filter((n) => n.toLowerCase().includes(q))
    : expanded
      ? sorted
      : [...new Set([...selected, ...sorted.slice(0, TOP_N)])];

  const hiddenCount = sorted.length - visible.length;

  return (
    <div className="space-y-2.5">
      <div className="relative">
        <MagnifyingGlass
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={tr("Cari teknologi...", "Search technology...", language)}
          aria-label={tr("Cari teknologi", "Search technology", language)}
          className="glass-control min-h-[44px] w-full rounded-full border pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        />
      </div>

      {visible.length > 0 ? (
        <FilterChipGroup
          options={visible.map((n) => ({ value: n, label: `${n} · ${counts[n] ?? 0}` }))}
          selected={selected}
          onToggle={onToggle}
        />
      ) : (
        <p className="text-xs text-muted-foreground">
          {tr("Teknologi tidak ditemukan.", "No technology found.", language)}
        </p>
      )}

      {!q && sorted.length > TOP_N && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="min-h-[44px] rounded-full px-2 text-xs font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {expanded
            ? tr("Tampilkan lebih sedikit", "Show less", language)
            : tr(`Lihat semua (+${hiddenCount})`, `Show all (+${hiddenCount})`, language)}
        </button>
      )}
    </div>
  );
}
