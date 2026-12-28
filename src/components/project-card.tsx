import type { CSSProperties } from "react";
import {
  Code,
  DeviceMobile,
  Palette,
  AppWindow,
  PuzzlePiece,
  CalendarBlank,
  type Icon,
} from "@phosphor-icons/react";
import { categoryMeta, typeLabel, type Project, type ProjectCategory } from "@/data/projects";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { cn } from "@/lib/utils";

const iconMap: Record<ProjectCategory, Icon> = {
  web: Code,
  mobile: DeviceMobile,
  uiux: Palette,
  app: AppWindow,
  extension: PuzzlePiece,
};

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const { language } = useLanguage();
  const meta = categoryMeta[project.category];
  const Icon = iconMap[project.category];
  const visibleTech = project.techStack.slice(0, 4);
  const restCount = project.techStack.length - visibleTech.length;
  const mobileTech = project.techStack.slice(0, 2);
  const mobileRestCount = project.techStack.length - mobileTech.length;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "glass-card-interactive group flex h-full w-full flex-row sm:flex-col overflow-hidden rounded-2xl border text-left",
        "transition-[transform,background-color,box-shadow,border-color] duration-200 hover:-translate-y-0.5 sm:hover:-translate-y-1",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      )}
    >
      {/* Visual thumbnail: compact left media on mobile list, wide 16:10 header on desktop grid */}
      <div
        className={cn(
          "relative w-28 min-h-[116px] shrink-0 overflow-hidden bg-gradient-to-br sm:w-full sm:min-h-0 sm:aspect-[16/10]",
          meta.gradient,
        )}
      >
        {project.image ? (
          <>
            {project.mobileImage ? (
              <picture className="contents">
                <source media="(max-width: 639px)" srcSet={project.mobileImage} />
                <img
                  src={project.image}
                  alt={project.title}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </picture>
            ) : (
              <img
                src={project.image}
                alt={project.title}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}
            <div
              aria-hidden="true"
              className="card-image-scrim pointer-events-none absolute inset-x-0 bottom-0 h-[32%]"
              style={
                project.scrimColor
                  ? ({ "--scrim-color": project.scrimColor } as CSSProperties)
                  : undefined
              }
            />
            <div className="hidden sm:flex absolute right-3 top-3 h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-black/50 backdrop-blur-sm">
              <Icon className="h-[18px] w-[18px] text-white" weight="duotone" aria-hidden="true" />
            </div>
            <div className="hidden sm:block absolute bottom-3 left-4">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                {tr(meta.id, meta.en, language)}
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_60%)]" />
            {/* Mobile compact visual tile */}
            <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-2 sm:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/15 backdrop-blur-sm">
                <Icon className="h-5 w-5 text-white" weight="duotone" aria-hidden="true" />
              </div>
              <span className="font-display text-xs font-bold tabular-nums text-white/75">
                #{String(project.id).padStart(2, "0")}
              </span>
            </div>
            {/* Desktop visual banner */}
            <div className="hidden sm:flex absolute inset-0 items-center justify-between p-4">
              <span className="font-display text-6xl font-bold leading-none tabular-nums text-white/25">
                {String(project.id).padStart(2, "0")}
              </span>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/15 backdrop-blur-sm">
                <Icon className="h-5 w-5 text-white" weight="duotone" aria-hidden="true" />
              </div>
            </div>
            <div className="hidden sm:block absolute bottom-3 left-4">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                {tr(meta.id, meta.en, language)}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Body */}
      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
        <div className="mb-1.5 sm:mb-2 flex flex-wrap items-center gap-1">
          <span className="inline-flex sm:hidden rounded-full bg-accent/12 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
            {tr(meta.id, meta.en, language)}
          </span>
          {project.subcategories.slice(0, 1).map((sub) => (
            <span
              key={sub}
              className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-muted-foreground sm:hidden"
            >
              {sub}
            </span>
          ))}
          {project.subcategories.slice(0, 2).map((sub) => (
            <span
              key={sub}
              className="hidden sm:inline-flex rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
            >
              {sub}
            </span>
          ))}
        </div>

        <h3 className="font-display text-sm sm:text-lg font-bold leading-snug text-foreground line-clamp-2 transition-colors group-hover:text-accent">
          {project.title}
        </h3>

        <p className="mt-1 sm:mt-2 flex-1 text-xs sm:text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {tr(project.shortDesc.id, project.shortDesc.en, language)}
        </p>

        {/* Tech chips — compact on mobile list, expanded on desktop */}
        <div className="mt-2 sm:mt-3 flex flex-wrap gap-1 sm:hidden">
          {mobileTech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-border bg-background/80 px-1.5 py-0.5 text-[10px] font-medium text-foreground/85"
            >
              {t}
            </span>
          ))}
          {mobileRestCount > 0 && (
            <span className="rounded-md bg-accent/12 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-accent">
              +{mobileRestCount}
            </span>
          )}
        </div>
        <div className="mt-3 hidden sm:flex flex-wrap gap-1">
          {visibleTech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-border bg-background/80 px-1.5 py-0.5 text-[10px] font-medium text-foreground/85"
            >
              {t}
            </span>
          ))}
          {restCount > 0 && (
            <span className="rounded-md bg-accent/12 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-accent">
              +{restCount}
            </span>
          )}
        </div>

        {/* Footer meta */}
        <div className="mt-2 sm:mt-3 flex flex-wrap items-center justify-between gap-1.5 border-t border-border/60 pt-2 sm:pt-2.5 text-[10px] sm:text-[11px] text-muted-foreground">
          <span className="font-semibold text-foreground/75">
            {tr(typeLabel[project.type].id, typeLabel[project.type].en, language)}
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <CalendarBlank className="h-3.5 w-3.5 shrink-0" weight="duotone" aria-hidden="true" />
            {project.period}
          </span>
        </div>
      </div>
    </button>
  );
}
