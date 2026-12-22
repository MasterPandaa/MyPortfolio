import {
  Brain,
  Database,
  Wrench,
  ArrowSquareOut,
  GithubLogo,
  BookOpen,
  Tag,
  Gauge,
  Pulse,
  Cube,
  type Icon,
} from "@phosphor-icons/react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { categoryMeta, statusMeta, type AiItem, type AiCategory } from "@/data/ai-data";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { cn } from "@/lib/utils";

const iconMap: Record<AiCategory, Icon> = {
  model: Brain,
  dataset: Database,
  tool: Wrench,
};

interface Props {
  item: AiItem | null;
  onClose: () => void;
}

export function AiDetailDialog({ item, onClose }: Props) {
  const { language } = useLanguage();
  if (!item) return null;

  const meta = categoryMeta[item.category];
  const stat = statusMeta[item.status];
  const Icon = iconMap[item.category];

  const highlights =
    item.category === "model"
      ? item.metrics
      : item.category === "dataset"
        ? item.volume
          ? [item.volume]
          : undefined
        : item.runtime;
  const highlightTitle =
    item.category === "model"
      ? tr("Metrik & Performa", "Metrics & Performance", language)
      : item.category === "dataset"
        ? tr("Volume & Format", "Volume & Format", language)
        : tr("Runtime & Output", "Runtime & Output", language);

  return (
    <Dialog open={!!item} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl lg:max-w-3xl max-h-[85dvh] overflow-y-auto p-0 gap-0">
        {/* Visual header */}
        <div
          className={cn(
            "relative min-h-[160px] sm:min-h-[200px] w-full overflow-hidden bg-gradient-to-br",
            meta.gradient,
          )}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.28),transparent_60%)]" />
          <div className="relative flex min-h-[160px] sm:min-h-[200px] flex-col justify-between gap-4 p-4 sm:p-6 pr-14">
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/15 backdrop-blur-sm"
              >
                <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" weight="duotone" />
              </div>
              <span className="font-display text-4xl sm:text-6xl font-bold leading-none tabular-nums text-white/30">
                {String(item.id).padStart(2, "0")}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="inline-flex items-center rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                {tr(meta.id, meta.en, language)}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] sm:text-xs font-semibold text-white backdrop-blur-sm">
                <span className={cn("h-1.5 w-1.5 rounded-full", stat.dot)} aria-hidden="true" />
                {tr(stat.id, stat.en, language)}
              </span>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6">
          <DialogHeader className="mb-2">
            <DialogTitle className="font-display text-xl sm:text-2xl md:text-3xl font-bold leading-tight text-balance">
              {item.title}
            </DialogTitle>
          </DialogHeader>
          <p className="text-xs sm:text-sm italic text-muted-foreground">
            {tr(item.subtitle.id, item.subtitle.en, language)}
          </p>

          {/* Meta grid — concise, non-duplicated */}
          <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-border bg-secondary/50 p-3.5 sm:p-4 sm:grid-cols-2">
            <MetaItem
              icon={Cube}
              label={tr("Tipe", "Type", language)}
              value={tr(meta.id, meta.en, language)}
            />
            {item.domain && (
              <MetaItem icon={Tag} label={tr("Domain", "Domain", language)} value={item.domain} />
            )}
            <MetaItem icon={Pulse} label="Status" value={tr(stat.id, stat.en, language)} />
          </div>

          {/* Description */}
          <div className="mt-6">
            <h4 className="mb-2 flex items-center gap-2 font-display text-base font-bold text-foreground">
              <BookOpen
                className="h-[18px] w-[18px] shrink-0 text-accent"
                weight="duotone"
                aria-hidden="true"
              />
              {tr("Deskripsi", "Description", language)}
            </h4>
            <p className="text-sm leading-relaxed text-foreground/85">
              {tr(item.description.id, item.description.en, language)}
            </p>
          </div>

          {/* Highlights */}
          {highlights && highlights.length > 0 && (
            <div className="mt-6">
              <h4 className="mb-2 flex items-center gap-2 font-display text-base font-bold text-foreground">
                <Gauge
                  className="h-[18px] w-[18px] shrink-0 text-accent"
                  weight="duotone"
                  aria-hidden="true"
                />
                {highlightTitle}
              </h4>
              <ul className="space-y-1.5">
                {highlights.map((h, i) => (
                  <li key={i} className="flex gap-2 text-sm tabular-nums text-foreground/90">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tags (single source for keywords) */}
          <div className="mt-6">
            <h4 className="mb-2 font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-muted-foreground">
              {tr("Kata Kunci", "Keywords", language)}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {item.keywords.map((k) => (
                <span
                  key={k}
                  className="rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground"
                >
                  {k}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          {(item.demoUrl || item.repoUrl || item.referenceUrl) && (
            <div className="mt-6 flex flex-wrap gap-2">
              {item.demoUrl && (
                <a
                  href={item.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-accent inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold text-accent-foreground transition-[background-color,box-shadow,transform] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <ArrowSquareOut
                    className="h-[18px] w-[18px] shrink-0"
                    weight="duotone"
                    aria-hidden="true"
                  />
                  {item.demoUrl.includes("kaggle.com")
                    ? tr("Lihat di Kaggle", "View on Kaggle", language)
                    : tr("Lihat Demo", "View Demo", language)}
                </a>
              )}
              {item.repoUrl && (
                <a
                  href={item.repoUrl}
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
              )}
              {item.referenceUrl && (
                <a
                  href={item.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-control inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold text-foreground transition-[color,background-color,border-color,transform] hover:text-accent active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <BookOpen
                    className="h-[18px] w-[18px] shrink-0"
                    weight="duotone"
                    aria-hidden="true"
                  />
                  {item.referenceLabel
                    ? tr(item.referenceLabel.id, item.referenceLabel.en, language)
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
