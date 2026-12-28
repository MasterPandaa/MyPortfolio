import { useEffect, useState } from "react";
import {
  BookOpen,
  ArrowSquareOut,
  FileText,
  CalendarBlank,
  Buildings,
  Users,
  Compass,
  ListChecks,
  Tag,
  Images,
  X,
} from "@phosphor-icons/react";
import { Dialog } from "@/components/ui/dialog";
import {
  awardTypeMeta,
  categoryMeta,
  publicationTypeMeta,
  type AchievementCertificate,
  type AchievementItem,
} from "@/data/achievements";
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

interface Props {
  item: AchievementItem | null;
  onClose: () => void;
}

export function AchievementDetailDialog({ item, onClose }: Props) {
  const { language } = useLanguage();
  const [activeCert, setActiveCert] = useState<AchievementCertificate | null>(null);

  useEffect(() => {
    setActiveCert(null);
  }, [item?.id]);

  if (!item) return null;

  const meta = categoryMeta[item.category];
  const pubTag =
    item.category === "publication" && item.publicationType
      ? publicationTypeMeta[item.publicationType]
      : null;
  const awardTag =
    item.category === "award" && item.awardType ? awardTypeMeta[item.awardType] : null;
  const typeTag = pubTag ?? awardTag;

  const issuerLabel =
    item.category === "publication"
      ? tr("Jurnal / Repositori", "Journal / Repository", language)
      : tr("Penyelenggara", "Organizer", language);
  const issuerValue = item.category === "publication" ? item.journal : item.issuer;
  const dateLabel =
    item.category === "publication"
      ? tr("Terbit", "Published", language)
      : tr("Tahun", "Year", language);
  const dateValue = item.publishedDate
    ? tr(item.publishedDate.id, item.publishedDate.en, language)
    : String(item.year);

  const summaryText = item.abstract
    ? tr(item.abstract.id, item.abstract.en, language)
    : tr(item.description.id, item.description.en, language);
  const summaryTitle =
    item.category === "publication"
      ? item.publicationType === "community"
        ? tr("Ringkasan Kegiatan", "Activity Summary", language)
        : tr("Ringkasan Penelitian", "Research Summary", language)
      : tr("Ringkasan Penghargaan", "Award Summary", language);
  const methodologyTitle =
    item.category === "award"
      ? tr("Peran & Implementasi", "Role & Implementation", language)
      : item.publicationType === "community"
        ? tr("Pelaksanaan", "Implementation", language)
        : tr("Metodologi", "Methodology", language);
  const findingsTitle =
    item.category === "award"
      ? tr("Capaian & Bukti", "Highlights & Verification", language)
      : item.publicationType === "community"
        ? tr("Hasil & Luaran", "Outcomes & Outputs", language)
        : tr("Temuan Utama", "Key Findings", language);
  const findingsList = item.findings
    ? language === "id"
      ? item.findings.id
      : item.findings.en
    : null;
  const actionText = item.actionLabel
    ? tr(item.actionLabel.id, item.actionLabel.en, language)
    : tr("Baca Publikasi", "Read Publication", language);
  const certActionText = item.certificateUrl?.toLowerCase().endsWith(".pdf")
    ? tr("Lihat Sertifikat (PDF)", "View Certificate (PDF)", language)
    : tr("Lihat Sertifikat", "View Certificate", language);

  const hasLinks = !!item.certificateUrl || (item.category === "publication" && !!item.doiUrl);

  return (
    <Dialog open={!!item} onOpenChange={(open) => !open && onClose()}>
      <DetailShell
        footer={
          hasLinks || item.doi ? (
            <>
              {item.certificateUrl && (
                <ActionLink href={item.certificateUrl} icon={FileText}>
                  {certActionText}
                </ActionLink>
              )}
              {item.category === "publication" && item.doiUrl && (
                <ActionLink href={item.doiUrl} icon={ArrowSquareOut}>
                  {actionText}
                </ActionLink>
              )}
              {item.doi && (
                <span className="ml-auto hidden text-xs tabular-nums text-muted-foreground sm:inline">
                  DOI: {item.doi}
                </span>
              )}
            </>
          ) : undefined
        }
      >
        <DetailHero
          gradient={meta.gradient}
          image={item.detailImage ?? item.thumbnail}
          imageAlt={item.title}
          imagePosition={item.imagePosition}
          scrimColor={item.scrimColor}
          title={item.title}
          badges={
            <>
              <HeroBadge>
                <span className="uppercase tracking-wider">{tr(meta.id, meta.en, language)}</span>
              </HeroBadge>
              {typeTag && (
                <HeroBadge dot="bg-white">{tr(typeTag.id, typeTag.en, language)}</HeroBadge>
              )}
            </>
          }
        />

        <div className="p-4 sm:p-6">
          <MetaGrid>
            {issuerValue && <MetaItem icon={Buildings} label={issuerLabel} value={issuerValue} />}
            {item.authors && (
              <MetaItem
                icon={Users}
                label={
                  item.category === "award"
                    ? tr("Penerima / Tim", "Recipient / Team", language)
                    : tr("Penulis", "Authors", language)
                }
                value={item.authors}
              />
            )}
            <MetaItem icon={CalendarBlank} label={dateLabel} value={dateValue} />
          </MetaGrid>

          <SectionBlock icon={BookOpen} title={summaryTitle}>
            <Prose>{summaryText}</Prose>
          </SectionBlock>

          {item.methodology && (
            <SectionBlock icon={Compass} title={methodologyTitle}>
              <Prose>{tr(item.methodology.id, item.methodology.en, language)}</Prose>
            </SectionBlock>
          )}

          {findingsList && findingsList.length > 0 && (
            <SectionBlock icon={ListChecks} title={findingsTitle}>
              <BulletList items={findingsList} />
            </SectionBlock>
          )}

          {item.certificates && item.certificates.length > 0 && (
            <SectionBlock icon={Images} title={tr("Sertifikat", "Certificates", language)}>
              {activeCert && (
                <div className="mb-3 overflow-hidden rounded-2xl border border-border bg-secondary/40">
                  <div className="relative">
                    <img
                      src={activeCert.src}
                      alt={tr(activeCert.caption.id, activeCert.caption.en, language)}
                      className="max-h-[460px] w-full bg-background/60 object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => setActiveCert(null)}
                      aria-label={tr("Tutup pratinjau", "Close preview", language)}
                      className="absolute right-2.5 top-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-black/75 text-white transition-colors hover:bg-black/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <X className="h-4 w-4" weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="border-t border-border/60 px-3 py-2 text-xs text-muted-foreground">
                    {tr(activeCert.caption.id, activeCert.caption.en, language)}
                  </p>
                </div>
              )}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {item.certificates.map((cert) => {
                  const isActive = activeCert?.src === cert.src;
                  const caption = tr(cert.caption.id, cert.caption.en, language);
                  return (
                    <button
                      key={cert.src}
                      type="button"
                      onClick={() => setActiveCert(isActive ? null : cert)}
                      className={cn(
                        "group overflow-hidden rounded-xl border bg-card text-left transition-[border-color,box-shadow]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                        isActive
                          ? "border-accent ring-2 ring-accent/30"
                          : "border-border hover:border-accent/60",
                      )}
                    >
                      <div className="aspect-[1114/792] w-full overflow-hidden bg-secondary/50">
                        <img
                          src={cert.src}
                          alt={caption}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="truncate px-3 py-2 text-xs font-medium leading-snug text-muted-foreground">
                        {caption}
                      </p>
                    </button>
                  );
                })}
              </div>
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
