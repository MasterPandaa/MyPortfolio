import type { ProjectCategory } from "@/data/projects";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { PillTabs } from "@/components/pill-tabs";

export type FilterValue = "all" | ProjectCategory;

interface CategoryFilterProps {
  value: FilterValue;
  onChange: (v: FilterValue) => void;
  counts: Record<FilterValue, number>;
}

const options: { value: FilterValue; id: string; en: string }[] = [
  { value: "all", id: "Semua", en: "All" },
  { value: "web", id: "Web", en: "Web" },
  { value: "mobile", id: "Mobile", en: "Mobile" },
  { value: "uiux", id: "UI/UX", en: "UI/UX" },
  { value: "app", id: "Aplikasi", en: "App" },
  { value: "extension", id: "Ekstensi", en: "Extension" },
];

export function CategoryFilter({ value, onChange, counts }: CategoryFilterProps) {
  const { language } = useLanguage();
  return (
    <PillTabs
      ariaLabel={tr("Filter kategori proyek", "Filter project categories", language)}
      value={value}
      onChange={onChange}
      options={options.map((opt) => ({
        value: opt.value,
        label: tr(opt.id, opt.en, language),
        count: counts[opt.value],
      }))}
    />
  );
}
