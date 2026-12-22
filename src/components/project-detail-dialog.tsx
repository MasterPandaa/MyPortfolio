import { useEffect, useState } from "react";
import {
  Code,
  DeviceMobile,
  Palette,
  AppWindow,
  PuzzlePiece,
  CalendarBlank,
  Buildings,
  UserCircle,
  Pulse,
  ArrowSquareOut,
  GithubLogo,
  Lightbulb,
  Target,
  BookOpen,
  Images,
  X,
  type Icon,
} from "@phosphor-icons/react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  categoryMeta,
  typeLabel,
  type Project,
  type ProjectCategory,
  type ProjectScreenshot,
} from "@/data/projects";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { cn } from "@/lib/utils";

const iconMap: Record<ProjectCategory, Icon> = {
  web: Code,
  mobile: DeviceMobile,
  uiux: Palette,
  app: AppWindow,
  extension: PuzzlePiece,
};

interface ProjectDetailDialogProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailDialog({ project, onClose }: ProjectDetailDialogProps) {
  const { language } = useLanguage();
  const [activeShot, setActiveShot] = useState<ProjectScreenshot | null>(null);

  useEffect(() => {
    setActiveShot(null);
  }, [project?.id]);

  if (!project) return null;
  const meta = categoryMeta[project.category];
  const Icon = iconMap[project.category];

  return (
    <Dialog open={!!project} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl lg:max-w-3xl max-h-[85dvh] overflow-y-auto p-0 gap-0">
        {/* Visual header */}
        <div
          className={cn(
            "relative min-h-[168px] sm:min-h-[210px] w-full overflow-hidden bg-gradient-to-br",
            meta.gradient,
          )}
        >
          {project.image ? (
            <>
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
            </>
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.28),transparent_60%)]" />
          )}
          <div className="relative flex min-h-[168px] sm:min-h-[210px] flex-col justify-between gap-4 p-4 sm:p-6 pr-14">
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className={cn(
                  "flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border border-white/25 backdrop-blur-sm",
                  project.image ? "bg-black/45" : "bg-white/15",
                )}
              >
                <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" weight="duotone" />
              </div>
              {!project.image && (
                <span className="font-display text-4xl sm:text-6xl font-bold leading-none tabular-nums text-white/30">
                  {String(project.id).padStart(2, "0")}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span
                className={cn(
                  "inline-flex items-center rounded-full border border-white/25 px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm",
                  project.image ? "bg-black/55" : "bg-white/15",
                )}
              >
                {tr(meta.id, meta.en, language)}
              </span>
              {project.subcategories.map((sub) => (
                <span
                  key={sub}
                  className={cn(
                    "rounded-full border border-white/20 px-2.5 py-0.5 text-[11px] text-white/95 backdrop-blur-sm",
                    project.image ? "bg-black/45" : "bg-white/10",
                  )}
                >
                  {sub}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6">
          <DialogHeader className="mb-3 sm:mb-4">
            <DialogTitle className="font-display text-xl sm:text-2xl md:text-3xl font-bold leading-tight text-balance">
              {project.title}
            </DialogTitle>
          </DialogHeader>

          <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
            {tr(project.shortDesc.id, project.shortDesc.en, language)}
          </p>

          {/* Meta grid */}
          <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-border bg-secondary/50 p-3.5 sm:p-4 sm:grid-cols-2">
            <MetaItem
              icon={UserCircle}
              label={tr("Peran", "Role", language)}
              value={tr(project.role.id, project.role.en, language)}
            />
            <MetaItem
              icon={Buildings}
              label={tr("Mitra", "Partner", language)}
              value={project.partner}
            />
            <MetaItem
              icon={CalendarBlank}
              label={tr("Periode", "Period", language)}
              value={project.period}
            />
            <MetaItem
              icon={Pulse}
              label={tr("Tipe", "Type", language)}
              value={tr(typeLabel[project.type].id, typeLabel[project.type].en, language)}
            />
            <MetaItem
              icon={Pulse}
              label="Status"
              value={tr(project.status.id, project.status.en, language)}
            />
          </div>

          {/* Sections */}
          <Section
            icon={BookOpen}
            title={tr("Ringkasan", "Overview", language)}
            body={tr(project.overview.id, project.overview.en, language)}
          />
          <Section
            icon={Target}
            title={tr("Tantangan & Solusi", "Challenges & Solutions", language)}
            body={tr(project.challenges.id, project.challenges.en, language)}
          />
          <Section
            icon={Lightbulb}
            title={tr("Pembelajaran", "Lessons Learned", language)}
            body={tr(project.lessons.id, project.lessons.en, language)}
          />

          {/* Tech Stack */}
          <div className="mt-6">
            <h4 className="mb-2 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="mt-6">
            <h4 className="mb-2 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-muted-foreground">
              {tr("Fitur Utama", "Key Features", language)}
            </h4>
            <ul className="space-y-1.5">
              {(language === "id" ? project.features.id : project.features.en).map((f, i) => (
                <li key={i} className="flex gap-2 text-sm leading-relaxed text-foreground/90">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Screenshots gallery */}
          {project.screenshots && project.screenshots.length > 0 && (
            <div className="mt-6">
              <h4 className="mb-3 flex items-center gap-2 font-display text-base font-bold text-foreground">
                <Images
                  className="h-[18px] w-[18px] text-accent"
                  weight="duotone"
                  aria-hidden="true"
                />
                {tr("Tangkapan Layar", "Screenshots", language)}
              </h4>
              {activeShot && (
                <div className="mb-3 overflow-hidden rounded-xl border border-border bg-secondary/40">
                  <div className="relative">
                    <img
                      src={activeShot.src}
                      alt={tr(activeShot.caption.id, activeShot.caption.en, language)}
                      className="max-h-[420px] w-full bg-background/60 object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => setActiveShot(null)}
                      aria-label={tr("Tutup pratinjau", "Close preview", language)}
                      className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <X className="h-4 w-4" weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="border-t border-border/60 px-3 py-2 text-xs text-muted-foreground">
                    {tr(activeShot.caption.id, activeShot.caption.en, language)}
                  </p>
                </div>
              )}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {project.screenshots.map((shot) => {
                  const isActive = activeShot?.src === shot.src;
                  const caption = tr(shot.caption.id, shot.caption.en, language);
                  return (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setActiveShot(isActive ? null : shot)}
                      className={cn(
                        "group overflow-hidden rounded-xl border bg-card text-left transition-[border-color,box-shadow]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                        isActive
                          ? "border-accent ring-2 ring-accent/30"
                          : "border-border hover:border-accent/60",
                      )}
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-secondary/50">
                        <img
                          src={shot.src}
                          alt={caption}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <p className="truncate px-2.5 py-2 text-[11px] font-medium leading-snug text-muted-foreground">
                        {caption}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Links */}
          {(project.demoUrl ||
            project.repoUrl ||
            project.referenceUrl ||
            project.repoAccess === "private-nda" ||
            project.repoAccess === "internal") && (
            <div className="mt-6 flex flex-wrap gap-2">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-accent inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold text-accent-foreground transition-[background-color,box-shadow,transform] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <ArrowSquareOut
                    className="h-[18px] w-[18px] shrink-0"
                    weight="duotone"
                    aria-hidden="true"
                  />
                  {tr("Lihat Demo", "View Demo", language)}
                </a>
              )}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-control inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold text-foreground transition-[color,background-color,border-color,transform] hover:text-accent active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <GithubLogo
                    className="h-[18px] w-[18px] shrink-0"
                    weight="duotone"
                    aria-hidden="true"
                  />
                  {tr("Repositori", "Repository", language)}
                </a>
              ) : (
                (project.repoAccess === "private-nda" || project.repoAccess === "internal") && (
                  <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-dashed border-border px-4 py-2 text-sm text-muted-foreground">
                    <GithubLogo
                      className="h-[18px] w-[18px] shrink-0"
                      weight="duotone"
                      aria-hidden="true"
                    />
                    {project.repoAccess === "internal"
                      ? tr("Internal Deployment", "Internal Deployment", language)
                      : tr("Private / Client NDA", "Private / Client NDA", language)}
                  </span>
                )
              )}
              {project.referenceUrl && (
                <a
                  href={project.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-control inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold text-foreground transition-[color,background-color,border-color,transform] hover:text-accent active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <BookOpen
                    className="h-[18px] w-[18px] shrink-0"
                    weight="duotone"
                    aria-hidden="true"
                  />
                  {project.referenceLabel
                    ? tr(project.referenceLabel.id, project.referenceLabel.en, language)
                    : tr("Lihat Referensi", "View Reference", language)}
                </a>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function MetaItem({ icon: Icon, label, value }: { icon: Icon; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <div
        aria-hidden="true"
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card"
      >
        <Icon className="h-[18px] w-[18px] text-accent" weight="duotone" />
      </div>
      <div className="min-w-0">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
        <div className="break-words text-sm font-medium text-foreground">{value}</div>
      </div>
    </div>
  );
}

function Section({ icon: Icon, title, body }: { icon: Icon; title: string; body: string }) {
  return (
    <div className="mt-6">
      <h4 className="mb-2 flex items-center gap-2 font-display text-base font-bold text-foreground">
        <Icon
          className="h-[18px] w-[18px] shrink-0 text-accent"
          weight="duotone"
          aria-hidden="true"
        />
        {title}
      </h4>
      <p className="text-sm leading-relaxed text-foreground/85">{body}</p>
    </div>
  );
}
