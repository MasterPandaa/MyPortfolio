import { BookOpen, UsersThree, Trophy, type Icon } from "@phosphor-icons/react";
import {
  achievementItems as staticAchievementItems,
  type AchievementCategory,
  type AchievementItem,
} from "@/data/achievements";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { cn } from "@/lib/utils";

interface StatDef {
  key: string;
  tab: AchievementCategory;
  id: string;
  en: string;
  icon: Icon;
  gradient: string;
  count: (items: AchievementItem[]) => number;
}

const statDefs: StatDef[] = [
  {
    key: "research",
    tab: "publication",
    id: "Publikasi Riset",
    en: "Research Papers",
    icon: BookOpen,
    gradient: "from-[oklch(0.45_0.11_200)] via-accent to-accent-glow",
    count: (items) =>
      items.filter((i) => i.category === "publication" && i.publicationType === "research").length,
  },
  {
    key: "community",
    tab: "publication",
    id: "Publikasi Pengabdian",
    en: "Community Service",
    icon: UsersThree,
    gradient: "from-emerald-600 via-teal-600 to-emerald-700",
    count: (items) =>
      items.filter((i) => i.category === "publication" && i.publicationType === "community").length,
  },
  {
    key: "award",
    tab: "award",
    id: "Penghargaan",
    en: "Awards",
    icon: Trophy,
    gradient: "from-[oklch(0.6_0.14_60)] via-[oklch(0.65_0.15_45)] to-[oklch(0.55_0.16_30)]",
    count: (items) => items.filter((i) => i.category === "award").length,
  },
];

export function AchievementStats({
  items: achievementItems = staticAchievementItems,
  activeTab,
  onSelectTab,
}: {
  items?: AchievementItem[];
  activeTab?: "all" | AchievementCategory;
  onSelectTab?: (tab: "all" | AchievementCategory) => void;
}) {
  const { language } = useLanguage();
  return (
    <div className="grid grid-cols-1 gap-2.5 min-[440px]:grid-cols-3 sm:gap-3 md:gap-4">
      {statDefs.map((stat) => {
        const Icon = stat.icon;
        const count = stat.count(achievementItems);
        const active = activeTab === stat.tab;
        return (
          <button
            key={stat.key}
            type="button"
            aria-pressed={active}
            onClick={() => onSelectTab?.(active ? "all" : stat.tab)}
            className={cn(
              "glass-card-interactive group relative w-full cursor-pointer overflow-hidden rounded-2xl border p-3.5 text-left sm:p-4",
              "transition-[transform,background-color,box-shadow,border-color] duration-200 hover:-translate-y-0.5 active:scale-[0.98]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              active && "border-accent ring-2 ring-accent/30",
            )}
          >
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full blur-2xl bg-gradient-to-br transition-opacity duration-200",
                active ? "opacity-35" : "opacity-20 group-hover:opacity-30",
                stat.gradient,
              )}
            />
            <div className="relative flex items-center justify-between gap-2 min-[440px]:items-start">
              <div className="min-w-0">
                <div className="truncate text-[11px] sm:text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {tr(stat.id, stat.en, language)}
                </div>
                <div className="mt-1 sm:mt-2 font-display text-fluid-stat font-bold tabular-nums text-foreground">
                  {count}
                </div>
                <div className="mt-0.5 sm:mt-1 text-[11px] text-muted-foreground">
                  {tr("item", "items", language)}
                </div>
              </div>
              <div
                aria-hidden="true"
                className={cn(
                  "flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm",
                  stat.gradient,
                )}
              >
                <Icon className="h-5 w-5" weight="duotone" />
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
