import {
  ArrowSquareOut,
  GithubLogo,
  BookOpen,
  Tag,
  Gauge,
  Pulse,
  Cube,
} from "@phosphor-icons/react";
import { Dialog } from "@/components/ui/dialog";
import { categoryMeta, statusMeta, type AiItem } from "@/data/ai-data";
import { useLanguage, t as tr } from "@/contexts/language-context";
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

interface Props {
  item: AiItem | null;
  onClose: () => void;
}

export function AiDetailDialog({ item, onClose }: Props) {
  const { language } = useLanguage();
  if (!item) return null;

  const meta = categoryMeta[item.category];
  const stat = statusMeta[item.status];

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

  const hasLinks = !!(item.demoUrl || item.repoUrl || item.referenceUrl);

  return (
    <Dialog open={!!item} onOpenChange={(open) => !open && onClose()}>
      <DetailShell
        footer={
          hasLinks ? (
            <>
              {item.demoUrl && (
                <ActionLink href={item.demoUrl} icon={ArrowSquareOut}>
                  {item.demoUrl.includes("kaggle.com")
                    ? tr("Lihat di Kaggle", "View on Kaggle", language)
                    : tr("Lihat Demo", "View Demo", language)}
                </ActionLink>
              )}
              {item.repoUrl && (
                <ActionLink href={item.repoUrl} icon={GithubLogo}>
                  {tr("Repositori", "Repository", language)}
                </ActionLink>
              )}
              {item.referenceUrl && (
                <ActionLink href={item.referenceUrl} icon={BookOpen}>
                  {item.referenceLabel
                    ? tr(item.referenceLabel.id, item.referenceLabel.en, language)
                    : tr("Lihat Referensi", "View Reference", language)}
                </ActionLink>
              )}
            </>
          ) : undefined
        }
      >
        <DetailHero
          gradient={meta.gradient}
          image={item.detailImage ?? item.thumbnail}
          mobileImage={item.detailMobileImage}
          imageAlt={item.title}
          title={item.title}
          subtitle={tr(item.subtitle.id, item.subtitle.en, language)}
          badges={
            <>
              <HeroBadge>
                <span className="uppercase tracking-wider">{tr(meta.id, meta.en, language)}</span>
              </HeroBadge>
              <HeroBadge dot={stat.dot}>{tr(stat.id, stat.en, language)}</HeroBadge>
            </>
          }
        />

        <div className="p-4 sm:p-6">
          <MetaGrid>
            <MetaItem
              icon={Cube}
              label={tr("Tipe", "Type", language)}
              value={tr(meta.id, meta.en, language)}
            />
            {item.domain && <MetaItem icon={Tag} label="Domain" value={item.domain} />}
            <MetaItem icon={Pulse} label="Status" value={tr(stat.id, stat.en, language)} />
          </MetaGrid>

          <SectionBlock icon={BookOpen} title={tr("Deskripsi", "Description", language)}>
            <Prose>{tr(item.description.id, item.description.en, language)}</Prose>
          </SectionBlock>

          {highlights && highlights.length > 0 && (
            <SectionBlock icon={Gauge} title={highlightTitle}>
              <BulletList items={highlights} />
            </SectionBlock>
          )}

          <SectionBlock icon={Tag} title={tr("Kata Kunci", "Keywords", language)}>
            <Chips items={item.keywords} />
          </SectionBlock>
        </div>
      </DetailShell>
    </Dialog>
  );
}
