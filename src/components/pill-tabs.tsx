import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface PillTabOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

interface PillTabsProps<T extends string> {
  options: PillTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
}

interface SliderRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function PillTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: PillTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [slider, setSlider] = useState<SliderRect | null>(null);
  const [hasMeasured, setHasMeasured] = useState(false);

  const activeIndex = options.findIndex((opt) => opt.value === value);

  const measureActive = useCallback(() => {
    const container = containerRef.current;
    const activeBtn = activeIndex >= 0 ? tabRefs.current[activeIndex] : null;
    if (!container || !activeBtn) return;

    setSlider({
      x: activeBtn.offsetLeft,
      y: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
    });
  }, [activeIndex]);

  useLayoutEffect(() => {
    measureActive();
    const raf = window.requestAnimationFrame(() => setHasMeasured(true));
    return () => window.cancelAnimationFrame(raf);
  }, [measureActive, options.length]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;

    const ro = new ResizeObserver(() => measureActive());
    ro.observe(container);
    return () => ro.disconnect();
  }, [measureActive]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (options.length === 0) return;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % options.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + options.length) % options.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = options.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      onChange(options[nextIndex].value);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "relative mx-auto flex w-full flex-wrap items-center justify-center gap-2 sm:w-fit sm:gap-1",
        "glass-tab-tray sm:rounded-full sm:border sm:p-1.5",
      )}
    >
      {/* Silky GPU-animated active glass pill slider (desktop / tablet pill tray) */}
      {slider && (
        <span
          aria-hidden="true"
          className="glass-accent pointer-events-none absolute left-0 top-0 hidden rounded-full border sm:block"
          style={{
            width: `${slider.width}px`,
            height: `${slider.height}px`,
            transform: `translate3d(${slider.x}px, ${slider.y}px, 0)`,
            transition: hasMeasured
              ? "transform var(--dur-sheet) var(--ease-expo), width var(--dur-sheet) var(--ease-expo)"
              : "none",
          }}
        />
      )}

      {options.map((opt, idx) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative z-10 inline-flex min-h-[40px] sm:min-h-[42px] items-center justify-center gap-2 rounded-full border px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium",
              "transition-[color,background-color,border-color,transform] duration-200 ease-out active:scale-[0.97]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              active
                ? cn(
                    "glass-accent text-accent-foreground",
                    slider &&
                      "sm:border-transparent sm:bg-transparent sm:bg-none sm:shadow-none sm:backdrop-blur-none",
                  )
                : "glass-control text-foreground/85 hover:text-foreground sm:border-transparent sm:bg-transparent sm:bg-none sm:text-muted-foreground sm:shadow-none sm:backdrop-blur-none sm:hover:text-foreground",
            )}
          >
            <span className="whitespace-nowrap">{opt.label}</span>
            {opt.count !== undefined && (
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums leading-none transition-colors duration-200",
                  active
                    ? "bg-accent-foreground/20 text-accent-foreground"
                    : "bg-secondary/80 text-muted-foreground",
                )}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
