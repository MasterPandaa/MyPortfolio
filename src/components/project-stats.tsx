import {
  Code,
  DeviceMobile,
  Palette,
  AppWindow,
  PuzzlePiece,
  type Icon,
} from "@phosphor-icons/react";
import {
  projects as staticProjects,
  categoryMeta,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { cn } from "@/lib/utils";

const items: {
  cat: ProjectCategory;
  icon: Icon;
}[] = [
  { cat: "web", icon: Code },
  { cat: "mobile", icon: DeviceMobile },
  { cat: "uiux", icon: Palette },
  { cat: "app", icon: AppWindow },
  { cat: "extension", icon: PuzzlePiece },
];

export function ProjectStats({ projects = staticProjects }: { projects?: Project[] }) {
  const { language } = useLanguage();
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5 sm:gap-3 md:gap-4">
      {items.map(({ cat, icon: Icon }) => {
        const count = projects.filter((p) => p.category === cat).length;
        const meta = categoryMeta[cat];
        return (
          <div
            key={cat}
            className={cn(
              "glass-card-interactive group relative overflow-hidden rounded-2xl border p-3.5 sm:p-4",
              "last:col-span-2 sm:last:col-span-1",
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
            <div className="relative flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="truncate text-[11px] sm:text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {tr(meta.id, meta.en, language)}
                </div>
                <div className="mt-1.5 sm:mt-2 font-display text-fluid-stat font-bold tabular-nums text-foreground">
                  {count}
                </div>
                <div className="mt-1 text-[11px] text-muted-foreground">
                  {tr("proyek", "projects", language)}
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
