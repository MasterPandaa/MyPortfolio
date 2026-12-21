import { useEffect, useId, useRef } from "react";
import { X, FadersHorizontal } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { t as tr } from "@/contexts/language-context";
import type { Language } from "@/contexts/language-context";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// ─── Trigger Button ────────────────────────────────────────────────────────────

interface FilterTriggerProps {
  onClick: () => void;
  activeCount: number;
  language: Language;
  expanded?: boolean;
}

export function FilterTrigger({ onClick, activeCount, language, expanded }: FilterTriggerProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      aria-expanded={expanded}
      className={cn(
        "relative inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-medium",
        "transition-[color,background-color,border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        activeCount > 0 ? "glass-accent text-accent-foreground" : "glass-control text-foreground",
      )}
    >
      <FadersHorizontal className="h-[18px] w-[18px]" weight="duotone" aria-hidden="true" />
      <span>{tr("Filter", "Filter", language)}</span>
      {activeCount > 0 && (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-foreground/25 px-1 text-xs font-bold tabular-nums">
          <span className="sr-only">{tr("aktif: ", "active: ", language)}</span>
          {activeCount}
        </span>
      )}
    </button>
  );
}

// ─── Sidebar Panel ─────────────────────────────────────────────────────────────

interface FilterSidebarProps {
  open: boolean;
  onClose: () => void;
  language: Language;
  title?: string;
  onReset: () => void;
  activeCount: number;
  children: React.ReactNode;
}

export function FilterSidebar({
  open,
  onClose,
  language,
  title,
  onReset,
  activeCount,
  children,
}: FilterSidebarProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Initial focus, Tab trap, Escape dismissal, and focus restoration
  useEffect(() => {
    if (!open || typeof document === "undefined") return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (e.key === "Tab" && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !panelRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !panelRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      {/* Smooth Backdrop */}
      <div
        onClick={onClose}
        data-open={open}
        className="sheet-backdrop fixed inset-0 z-[60] bg-navy-deep/45 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Floating Glass Slide-In Panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-hidden={!open}
        inert={!open}
        data-open={open}
        className={cn(
          "drawer-panel-right glass-panel fixed right-0 top-0 z-[70] flex h-full w-[332px] max-w-[92vw] flex-col rounded-l-3xl border-l",
          "sm:inset-y-3 sm:right-3 sm:h-[calc(100%-1.5rem)] sm:rounded-3xl sm:border",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/70 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <FadersHorizontal
              className="h-[18px] w-[18px] text-accent"
              weight="duotone"
              aria-hidden="true"
            />
            <h2 id={titleId} className="font-display text-base font-semibold text-foreground">
              {title ?? tr("Filter & Urutkan", "Filter & Sort", language)}
            </h2>
            {activeCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-xs font-bold tabular-nums text-accent-foreground">
                {activeCount}
              </span>
            )}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={tr("Tutup filter", "Close filter", language)}
            className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full text-muted-foreground transition-[color,background-color,transform] duration-200 hover:bg-secondary/80 hover:text-foreground active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-4 w-4" weight="bold" aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">{children}</div>

        {/* Footer */}
        <div className="border-t border-border px-5 py-4 flex gap-2">
          <button
            type="button"
            onClick={onReset}
            disabled={activeCount === 0}
            className={cn(
              "glass-control flex-1 min-h-[44px] rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              activeCount > 0
                ? "text-foreground"
                : "text-muted-foreground cursor-not-allowed opacity-50",
            )}
          >
            {tr("Reset", "Reset", language)}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="glass-accent flex-1 min-h-[44px] rounded-full border px-4 text-sm font-medium text-accent-foreground transition-[background-color,box-shadow,transform] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {tr("Selesai", "Done", language)}
          </button>
        </div>
      </div>
    </>
  );
}

// ─── Reusable Section & Chip inside sidebar ────────────────────────────────────

export function FilterSection({ label, children }: { label: string; children: React.ReactNode }) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className="space-y-2.5">
      <p
        id={headingId}
        className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground"
      >
        {label}
      </p>
      {children}
    </section>
  );
}

export function FilterChipGroup({
  options,
  selected,
  onToggle,
}: {
  options: { value: string; label: string }[];
  selected: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => {
        const active = selected.includes(opt.value);
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onToggle(opt.value)}
            className={cn(
              "min-h-[44px] rounded-full border px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              active
                ? "glass-accent text-accent-foreground"
                : "border-border/80 bg-background/60 dark:bg-background/45 text-foreground hover:border-accent/60 hover:bg-secondary/75",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function SortRadioGroup({
  options,
  selected,
  onSelect,
  ariaLabel = "Sort options",
}: {
  options: { value: string; label: string }[];
  selected: string;
  onSelect: (v: string) => void;
  ariaLabel?: string;
}) {
  const radioRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (options.length === 0) return;
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % options.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + options.length) % options.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = options.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      onSelect(options[nextIndex].value);
      radioRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div role="radiogroup" aria-label={ariaLabel} className="flex flex-col gap-1.5">
      {options.map((opt, idx) => {
        const active = selected === opt.value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              radioRefs.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            onClick={() => onSelect(opt.value)}
            className={cn(
              "flex min-h-[44px] items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              active
                ? "border-accent/75 bg-accent/14 text-foreground font-medium"
                : "border-border/80 bg-background/60 dark:bg-background/45 text-muted-foreground hover:border-accent/50 hover:bg-secondary/75 hover:text-foreground",
            )}
          >
            <span
              className={cn(
                "h-3.5 w-3.5 shrink-0 rounded-full border-2 flex items-center justify-center",
                active ? "border-accent" : "border-border",
              )}
            >
              {active && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
            </span>
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
