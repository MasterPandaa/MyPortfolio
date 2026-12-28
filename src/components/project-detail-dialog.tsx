import { useEffect, useState } from "react";
import {
  Code,
  CalendarBlank,
  Buildings,
  UserCircle,
  Pulse,
  Stack,
  ListChecks,
  ArrowSquareOut,
  GithubLogo,
  Lightbulb,
  Target,
  BookOpen,
  Images,
  LockSimple,
  X,
} from "@phosphor-icons/react";
import { Dialog } from "@/components/ui/dialog";
import { categoryMeta, typeLabel, type Project, type ProjectScreenshot } from "@/data/projects";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { cn } from "@/lib/utils";
import {
  ActionLink,
  BulletList,
  Chips,
  DetailHero,
  DetailShell,
  HeroBadge,
  MetaGrid,
  MetaItem,
  Prose,
  SectionBlock,
} from "@/components/detail-dialog-parts";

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
  const restricted = project.repoAccess === "private-nda" || project.repoAccess === "internal";
  const preparing = project.repoAccess === "preparing";
  const demoPreparing = project.demoAccess === "preparing";
  const hasLinks = !!(
    project.demoUrl ||
    project.repoUrl ||
    project.referenceUrl ||
    restricted ||
    preparing ||
    demoPreparing
  );

  return (
    <Dialog open={!!project} onOpenChange={(open) => !open && onClose()}>
      <DetailShell
        footer={
          hasLinks ? (
            <>
              {project.demoUrl ? (
                <ActionLink href={project.demoUrl} icon={ArrowSquareOut}>
                  {tr("Lihat Demo", "View Demo", language)}
                </ActionLink>
              ) : demoPreparing ? (
                <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-dashed border-border px-4 py-2 text-sm text-muted-foreground">
                  <LockSimple
                    className="h-[18px] w-[18px] shrink-0"
                    weight="duotone"
                    aria-hidden="true"
                  />
                  {tr("Demo (Belum Siap)", "Demo (In Preparation)", language)}
                </span>
              ) : preparing ? (
                <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-dashed border-border px-4 py-2 text-sm text-muted-foreground">
                  <LockSimple
                    className="h-[18px] w-[18px] shrink-0"
                    weight="duotone"
                    aria-hidden="true"
                  />
                  {tr("Demo (Terkunci)", "Demo (Locked)", language)}
                </span>
              ) : (
                restricted && (
                  <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-dashed border-border px-4 py-2 text-sm text-muted-foreground">
                    <LockSimple
                      className="h-[18px] w-[18px] shrink-0"
                      weight="duotone"
                      aria-hidden="true"
                    />
                    {project.repoAccess === "internal"
                      ? tr("Demo (Internal)", "Demo (Internal)", language)
                      : tr("Demo (Private Client)", "Demo (Private Client)", language)}
                  </span>
                )
              )}
              {project.repoUrl ? (
                <ActionLink href={project.repoUrl} icon={GithubLogo}>
                  {tr("Repositori", "Repository", language)}
                </ActionLink>
              ) : preparing ? (
                <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-dashed border-border px-4 py-2 text-sm text-muted-foreground">
                  <LockSimple
                    className="h-[18px] w-[18px] shrink-0"
                    weight="duotone"
                    aria-hidden="true"
                  />
                  {tr("Repositori (Belum Siap)", "Repository (In Preparation)", language)}
                </span>
              ) : (
                restricted && (
                  <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-dashed border-border px-4 py-2 text-sm text-muted-foreground">
                    <LockSimple
                      className="h-[18px] w-[18px] shrink-0"
                      weight="duotone"
                      aria-hidden="true"
                    />
                    {project.repoAccess === "internal"
                      ? tr("Repositori (Internal)", "Repository (Internal)", language)
                      : tr("Repositori (Private Client)", "Repository (Private Client)", language)}
                  </span>
                )
              )}
              {project.referenceUrl && (
                <ActionLink href={project.referenceUrl} icon={BookOpen}>
                  {project.referenceLabel
                    ? tr(project.referenceLabel.id, project.referenceLabel.en, language)
                    : tr("Lihat Referensi", "View Reference", language)}
                </ActionLink>
              )}
            </>
          ) : undefined
        }
      >
        <DetailHero
          gradient={meta.gradient}
          image={project.detailImage ?? project.image}
          mobileImage={project.detailMobileImage}
          imageAlt={project.title}
          scrimColor={project.scrimColor}
          title={project.title}
          subtitle={tr(project.shortDesc.id, project.shortDesc.en, language)}
          badges={
            <>
              <HeroBadge>
                <span className="uppercase tracking-wider">{tr(meta.id, meta.en, language)}</span>
              </HeroBadge>
              {project.subcategories.map((sub) => (
                <HeroBadge key={sub}>{sub}</HeroBadge>
              ))}
            </>
          }
        />

        <div className="p-4 sm:p-6">
          <MetaGrid>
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
              icon={Stack}
              label={tr("Tipe", "Type", language)}
              value={tr(typeLabel[project.type].id, typeLabel[project.type].en, language)}
            />
            <MetaItem
              icon={Pulse}
              label="Status"
              value={tr(project.status.id, project.status.en, language)}
            />
          </MetaGrid>

          <SectionBlock icon={BookOpen} title={tr("Ringkasan", "Overview", language)}>
            <Prose>{tr(project.overview.id, project.overview.en, language)}</Prose>
          </SectionBlock>
          <SectionBlock
            icon={Target}
            title={tr("Tantangan & Solusi", "Challenges & Solutions", language)}
          >
            <Prose>{tr(project.challenges.id, project.challenges.en, language)}</Prose>
          </SectionBlock>
          <SectionBlock icon={Lightbulb} title={tr("Pembelajaran", "Lessons Learned", language)}>
            <Prose>{tr(project.lessons.id, project.lessons.en, language)}</Prose>
          </SectionBlock>

          <SectionBlock icon={Code} title="Tech Stack">
            <Chips items={project.techStack} />
          </SectionBlock>

          <SectionBlock icon={ListChecks} title={tr("Fitur Utama", "Key Features", language)}>
            <BulletList items={language === "id" ? project.features.id : project.features.en} />
          </SectionBlock>

          {project.screenshots && project.screenshots.length > 0 && (
            <SectionBlock icon={Images} title={tr("Tangkapan Layar", "Screenshots", language)}>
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
            </SectionBlock>
          )}
        </div>
      </DetailShell>
    </Dialog>
  );
}
