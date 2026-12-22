import { Copy, ArrowSquareOut, Check } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import type { ContactItem } from "@/data/contacts";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { cn } from "@/lib/utils";

interface Props {
  item: ContactItem;
}

export function ContactCard({ item }: Props) {
  const { language } = useLanguage();
  const [copied, setCopied] = useState(false);
  const Icon = item.icon;

  const handleCopy = async (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const value = item.copyValue ?? item.handle;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(tr("Disalin ke clipboard", "Copied to clipboard", language), {
        description: value,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(tr("Gagal menyalin", "Failed to copy", language));
    }
  };

  const isCopyOnly = item.copyable && !item.external && !item.href;

  // Horizontal layout for primary items (WhatsApp, Email)
  if (item.primary) {
    const cardClasses = cn(
      "glass-card-interactive group relative flex w-full items-center gap-3 sm:gap-4 overflow-hidden rounded-2xl border p-3.5 sm:p-5 text-left cursor-pointer",
      "transition-[transform,background-color,border-color,box-shadow] duration-200 hover:-translate-y-0.5",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    );

    const iconAndText = (
      <>
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-15 blur-2xl bg-gradient-to-br",
            item.gradient,
          )}
        />
        <div
          aria-hidden="true"
          className={cn(
            "flex h-11 w-11 sm:h-13 sm:w-13 shrink-0 items-center justify-center rounded-xl border border-white/20 dark:border-white/10 bg-gradient-to-br text-white shadow-sm",
            item.gradient,
          )}
        >
          <Icon className="h-5.5 w-5.5 sm:h-6.5 sm:w-6.5" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            {item.label}
          </div>
          <div className="mt-0.5 break-all sm:break-words font-display text-sm sm:text-base md:text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-accent">
            {item.handle}
          </div>
        </div>
      </>
    );

    if (isCopyOnly) {
      return (
        <button
          type="button"
          onClick={handleCopy}
          aria-label={tr(
            `Salin ${item.label}: ${item.handle}`,
            `Copy ${item.label}: ${item.handle}`,
            language,
          )}
          className={cardClasses}
        >
          {iconAndText}
          <span
            aria-hidden="true"
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border/80 bg-background/65 dark:bg-background/45 text-muted-foreground transition-colors group-hover:border-accent group-hover:text-accent",
              copied && "border-emerald-500 text-emerald-600 dark:text-emerald-400",
            )}
          >
            {copied ? (
              <Check className="h-4 w-4" weight="bold" />
            ) : (
              <Copy className="h-[18px] w-[18px]" weight="duotone" />
            )}
          </span>
        </button>
      );
    }

    return (
      <div className={cardClasses}>
        {iconAndText}
        <div className="flex shrink-0 items-center gap-1">
          {item.copyable && (
            <button
              type="button"
              onClick={handleCopy}
              aria-label={tr(`Salin ${item.label}`, `Copy ${item.label}`, language)}
              className={cn(
                "relative z-20 flex h-11 w-11 items-center justify-center rounded-full border border-border/80 bg-background/65 dark:bg-background/45 text-muted-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                copied && "border-emerald-500 text-emerald-600 dark:text-emerald-400",
              )}
            >
              {copied ? (
                <Check className="h-4 w-4" weight="bold" />
              ) : (
                <Copy className="h-[18px] w-[18px]" weight="duotone" />
              )}
            </button>
          )}
          {item.href && (
            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-label={tr(
                `Buka ${item.label}: ${item.handle}`,
                `Open ${item.label}: ${item.handle}`,
                language,
              )}
              className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors group-hover:text-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent after:absolute after:inset-0 after:z-10"
            >
              <ArrowSquareOut className="h-[18px] w-[18px]" weight="duotone" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    );
  }

  // Vertical layout for secondary/social items (GitHub, LinkedIn, Kaggle, Instagram)
  return (
    <a
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noopener noreferrer" : undefined}
      className={cn(
        "glass-card-interactive group relative flex h-full min-h-[132px] flex-col items-center justify-center overflow-hidden rounded-2xl border p-4 text-center",
        "transition-[transform,background-color,border-color,box-shadow] duration-200 hover:-translate-y-0.5",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-12 blur-xl bg-gradient-to-br",
          item.gradient,
        )}
      />

      {item.external && (
        <div
          aria-hidden="true"
          className="absolute right-3 top-3 text-muted-foreground opacity-60 transition-[color,opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent group-hover:opacity-100"
        >
          <ArrowSquareOut className="h-4 w-4" weight="duotone" />
        </div>
      )}

      <div
        aria-hidden="true"
        className={cn(
          "mb-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 dark:border-white/10 bg-gradient-to-br text-white shadow-sm",
          item.gradient,
        )}
      >
        <Icon className="h-5.5 w-5.5" />
      </div>

      <div className="flex w-full min-w-0 flex-col items-center px-1">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          {item.label}
        </div>
        <div className="mt-1 w-full truncate font-display text-xs sm:text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
          {item.handle}
        </div>
      </div>
    </a>
  );
}
