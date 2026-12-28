import { MagnifyingGlass, X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { t as tr } from "@/contexts/language-context";
import type { Language } from "@/contexts/language-context";

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  language: Language;
  placeholder?: { id: string; en: string };
  className?: string;
}

export function SearchBar({
  value,
  onChange,
  language,
  placeholder = { id: "Cari nama, tag, tech stack...", en: "Search name, tag, tech stack..." },
  className,
}: SearchBarProps) {
  return (
    <div className={cn("relative min-w-0 flex-1", className)}>
      <MagnifyingGlass
        className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground"
        weight="duotone"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={tr(placeholder.id, placeholder.en, language)}
        className={cn(
          "glass-control min-h-[44px] w-full rounded-full border pl-10 pr-11 text-sm text-foreground",
          "placeholder:text-muted-foreground",
          "[&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent/70",
          "transition-[border-color,box-shadow,background-color] duration-200",
        )}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label={tr("Bersihkan pencarian", "Clear search", language)}
          className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <X className="h-4 w-4" weight="bold" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
