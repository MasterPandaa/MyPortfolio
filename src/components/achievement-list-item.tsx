import { Trophy, BookOpen, CalendarBlank, type Icon } from "@phosphor-icons/react";
import {
  awardTypeMeta,
  categoryMeta,
  publicationTypeMeta,
  type AchievementItem,
  type AchievementCategory,
} from "@/data/achievements";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { cn } from "@/lib/utils";

const iconMap: Record<AchievementCategory, Icon> = {
  award: Trophy,
  publication: BookOpen,
};

interface Props {
  item: AchievementItem;
  onClick: () => void;
}

export function AchievementListItem({ item, onClick }: Props) {
  const { language } = useLanguage();
  const meta = categoryMeta[item.category];
  const Icon = iconMap[item.category];
  const pubTag =
    item.category === "publication" && item.publicationType
      ? publicationTypeMeta[item.publicationType]
      : null;
  const awardTag =
    item.category === "award" && item.awardType ? awardTypeMeta[item.awardType] : null;
  const typeTag = pubTag ?? awardTag;

  const rightMetaLabel =
    item.category === "publication"
      ? tr("Jurnal / Repositori", "Journal / Repository", language)
      : tr("Penyelenggara", "Organizer", language);
  const rightMetaValue = item.category === "publication" ? item.journal : item.issuer;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "glass-card-interactive group flex w-full flex-row items-start gap-3 sm:gap-4 rounded-2xl border p-3.5 sm:p-5 text-left",
        "transition-[transform,background-color,border-color,box-shadow] duration-200 hover:-translate-y-0.5",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      )}
    >
      {/* Left: visual icon tile */}
      <div
        aria-hidden="true"
        className={cn(
          "flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm",
          meta.gradient,
        )}
      >
        <Icon className="h-6 w-6" weight="duotone" />
      </div>

      {/* Right wrapper: content + desktop side meta */}
      <div className="flex min-w-0 flex-1 flex-col gap-2.5 md:flex-row md:items-start md:justify-between md:gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-balance font-display text-sm sm:text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-accent">
            {item.title}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider tabular-nums text-muted-foreground">
              <CalendarBlank className="h-3.5 w-3.5 shrink-0" weight="duotone" aria-hidden="true" />
              {item.year}
            </span>
            {typeTag && (
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                  typeTag.bg,
                  typeTag.text,
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", typeTag.dot)} aria-hidden="true" />
                {tr(typeTag.id, typeTag.en, language)}
              </span>
            )}
          </div>
          <p className="mt-1.5 line-clamp-2 text-pretty text-xs sm:text-sm leading-relaxed text-foreground/85">
            {tr(item.description.id, item.description.en, language)}
          </p>
          <div className="mt-2 sm:mt-3 flex flex-wrap gap-1">
            {item.keywords.slice(0, 3).map((k) => (
              <span
                key={k}
                className="rounded-md border border-border bg-secondary/50 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-foreground/85"
              >
                {k}
              </span>
            ))}
            {item.keywords.length > 3 && (
              <span className="rounded-md border border-border bg-secondary/50 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-[11px] font-medium tabular-nums text-muted-foreground">
                +{item.keywords.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Side / footer meta */}
        {rightMetaValue && (
          <div className="shrink-0 border-t border-border/50 pt-2 md:max-w-[200px] md:border-t-0 md:pt-0 md:text-right">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {rightMetaLabel}
            </div>
            <div className="mt-0.5 text-[11px] sm:text-xs font-medium text-foreground/90">
              {rightMetaValue}
            </div>
          </div>
        )}
      </div>
    </button>
  );
}
