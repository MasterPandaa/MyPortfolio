import { SealCheck, Trophy, BookOpen, type Icon } from "@phosphor-icons/react";
import {
  achievementItems as staticAchievementItems,
  categoryMeta,
  type AchievementItem,
  type AchievementCategory,
} from "@/data/achievements";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { cn } from "@/lib/utils";

const items: { cat: AchievementCategory; icon: Icon }[] = [
  { cat: "certification", icon: SealCheck },
  { cat: "award", icon: Trophy },
  { cat: "publication", icon: BookOpen },
];

export function AchievementStats({
  items: achievementItems = staticAchievementItems,
}: {
  items?: AchievementItem[];
}) {
  const { language } = useLanguage();
  return (
    <div className="grid grid-cols-1 gap-2.5 min-[440px]:grid-cols-3 sm:gap-3 md:gap-4">
      {items.map(({ cat, icon: Icon }) => {
        const count = achievementItems.filter((i) => i.category === cat).length;
        const meta = categoryMeta[cat];
        return (
          <div
            key={cat}
            className={cn(
              "glass-card-interactive group relative overflow-hidden rounded-2xl border p-3.5 sm:p-4",
              "transition-[transform,background-color,box-shadow,border-color] duration-200 hover:-translate-y-0.5",
            )}
          >
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-20 blur-2xl bg-gradient-to-br",
                meta.gradient,
              )}
            />
            <div className="relative flex items-center justify-between gap-2 min-[440px]:items-start">
              <div className="min-w-0">
                <div className="truncate text-[11px] sm:text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {tr(meta.id, meta.en, language)}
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
                  meta.gradient,
                )}
              >
                <Icon className="h-5 w-5" weight="duotone" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
