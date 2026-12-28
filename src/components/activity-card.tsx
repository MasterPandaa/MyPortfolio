import { ArrowsOutSimple } from "@phosphor-icons/react";
import type { ActivityItem } from "@/data/activities";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { cn } from "@/lib/utils";

const ratioClass: Record<ActivityItem["ratio"], string> = {
  "3/4": "aspect-[3/4]",
  "4/3": "aspect-[4/3]",
  "16/9": "aspect-[16/9]",
  "9/16": "aspect-[9/16]",
  "1/1": "aspect-square",
  "2/3": "aspect-[2/3]",
  "3/2": "aspect-[3/2]",
};

interface Props {
  item: ActivityItem;
  onClick: () => void;
}

export function ActivityCard({ item, onClick }: Props) {
  const { language } = useLanguage();
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "glass-card-interactive group relative mb-3 block w-full overflow-hidden rounded-2xl border",
        "break-inside-avoid transition-[transform,border-color,box-shadow] duration-200",
        "hover:-translate-y-0.5",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      )}
    >
      <div className={cn("w-full overflow-hidden", ratioClass[item.ratio])}>
        <img
          src={item.image}
          alt={tr(item.alt.id, item.alt.en, language)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Caption & keyword overlay — readable in both light & dark mode and on touch screens */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 flex flex-col justify-end p-2.5 sm:p-3",
          "opacity-100 sm:opacity-0 sm:transition-opacity sm:duration-200 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100",
        )}
      >
        <div aria-hidden="true" className="card-image-scrim absolute inset-x-0 bottom-0 h-[32%]" />
        <div className="relative flex flex-wrap gap-1">
          {item.keywords.slice(0, 3).map((k) => (
            <span
              key={k}
              className="rounded-full border border-white/20 bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm backdrop-blur-md"
            >
              {k}
            </span>
          ))}
        </div>
      </div>

      {/* Zoom indicator */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full",
          "border border-white/20 bg-black/60 text-white shadow-sm backdrop-blur-md",
          "opacity-90 sm:opacity-0 sm:transition-opacity sm:duration-200 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100",
        )}
      >
        <ArrowsOutSimple className="h-4 w-4" weight="bold" />
      </div>
    </button>
  );
}
