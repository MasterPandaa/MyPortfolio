import type { ActivityItem } from "@/data/activities";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface Props {
  item: ActivityItem | null;
  onClose: () => void;
}

export function ActivityLightbox({ item, onClose }: Props) {
  const { language } = useLanguage();
  const open = !!item;
  const altText = item ? tr(item.alt.id, item.alt.en, language) : "";

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-4xl border-none bg-transparent p-2 sm:p-4 shadow-none">
        <DialogTitle className="sr-only">
          {altText || tr("Pratinjau foto aktivitas", "Activity photo preview", language)}
        </DialogTitle>
        {item && (
          <div className="flex flex-col items-center gap-3 sm:gap-4">
            <div className="relative w-full">
              <img
                src={item.image}
                alt={altText}
                className="mx-auto max-h-[78dvh] w-auto rounded-2xl object-contain shadow-2xl"
              />
            </div>
            <div className="glass-panel flex max-w-full flex-wrap justify-center gap-1.5 rounded-2xl sm:rounded-full border px-4 py-2">
              {item.keywords.map((k) => (
                <span
                  key={k}
                  className="rounded-full border border-border bg-secondary/70 px-2.5 py-0.5 text-xs font-semibold text-foreground"
                >
                  {k}
                </span>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
