import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Sun, MoonStars, Translate, SquaresFour, X, ArrowUpRight } from "@phosphor-icons/react";
import profileUrl from "@/assets/profile-avatar.png?url";
import { navItems, isRouteActive } from "@/data/navigation";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { useTheme } from "@/contexts/theme-context";
import { cn } from "@/lib/utils";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const drawerId = useId();
  const titleId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const firstNavRef = useRef<HTMLAnchorElement>(null);
  const { language, toggle: toggleLang } = useLanguage();
  const { theme, mode, toggle: toggleTheme } = useTheme();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const matchedIndex = useMemo(() => {
    return navItems.findIndex((item) => isRouteActive(item.to, pathname));
  }, [pathname]);

  const activeLabel =
    matchedIndex !== -1
      ? tr(navItems[matchedIndex].id, navItems[matchedIndex].en, language)
      : tr("Beranda", "Home", language);

  // Close drawer when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close drawer automatically when resizing to desktop breakpoint
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 768px)");
    const handleMediaChange = (e: MediaQueryListEvent | MediaQueryList) => {
      if (e.matches) setIsOpen(false);
    };
    handleMediaChange(mq);
    mq.addEventListener("change", handleMediaChange);
    return () => mq.removeEventListener("change", handleMediaChange);
  }, []);

  // Initial focus, Tab focus trap, Escape dismissal, and scroll lock while open
  useEffect(() => {
    if (!isOpen || typeof document === "undefined") return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      firstNavRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && sheetRef.current) {
        const focusables = Array.from(
          sheetRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !sheetRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !sheetRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const langActionLabel = tr(
    "ID — Ganti bahasa ke Inggris",
    "EN — Switch language to Indonesian",
    language,
  );
  const themeActionLabel =
    theme === "light"
      ? mode === "auto"
        ? tr("Tema Auto (Terang) — ubah ke gelap", "Auto Theme (Light) — switch to dark", language)
        : tr("Tema Terang — ubah ke gelap", "Light Theme — switch to dark", language)
      : mode === "auto"
        ? tr("Tema Auto (Gelap) — ubah ke terang", "Auto Theme (Dark) — switch to light", language)
        : tr("Tema Gelap — ubah ke terang", "Dark Theme — switch to light", language);

  const [homeItem, ...gridItems] = navItems;
  const HomeIcon = homeItem.icon;
  const isHomeActive = matchedIndex === 0;

  return (
    <>
      {/* Floating Glass Island Mobile Header */}
      <header className="pointer-events-none fixed inset-x-0 top-[calc(0.625rem+env(safe-area-inset-top))] z-50 px-3 sm:px-5 md:hidden">
        <div className="glass-nav pointer-events-auto mx-auto flex h-14 max-w-lg items-center justify-between gap-2 rounded-full border px-2 pr-2">
          {/* Left: Profile avatar + compact brand & active route indicator */}
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            aria-label={tr(
              "Beranda — Profil Muhammad Luthfi Abdillah",
              "Home — Muhammad Luthfi Abdillah profile",
              language,
            )}
            className={cn(
              "group flex min-w-0 items-center gap-2.5 rounded-full py-0.5 pl-0.5 pr-2.5 transition-colors",
              focusRing,
            )}
          >
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-accent/60 bg-white shadow-xs transition-transform duration-200 group-hover:scale-105">
              <img
                src={profileUrl}
                alt="Muhammad Luthfi Abdillah"
                className="h-full w-full rounded-full object-cover"
              />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="truncate font-display text-[13px] font-semibold tracking-tight text-foreground">
                M. Luthfi
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 truncate text-[11px] font-medium text-accent">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span className="truncate">{activeLabel}</span>
              </p>
            </div>
          </Link>

          {/* Right: Clean, uncrowded tactile controls */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeActionLabel}
              title={themeActionLabel}
              className={cn(
                "glass-control relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-foreground",
                "transition-[color,background-color,border-color,transform] duration-200 hover:text-accent active:scale-[0.95]",
                focusRing,
              )}
            >
              {theme === "light" ? (
                <Sun className="h-[18px] w-[18px]" weight="duotone" aria-hidden="true" />
              ) : (
                <MoonStars className="h-[18px] w-[18px]" weight="duotone" aria-hidden="true" />
              )}
              {mode === "auto" && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-accent"
                />
              )}
            </button>

            <button
              type="button"
              onClick={toggleLang}
              aria-label={langActionLabel}
              title={langActionLabel}
              className={cn(
                "glass-control inline-flex h-10 shrink-0 items-center gap-1 rounded-full border px-2.5 text-[11px] font-semibold tracking-wide text-foreground",
                "transition-[color,background-color,border-color,transform] duration-200 hover:text-accent active:scale-[0.95]",
                focusRing,
              )}
            >
              <Translate
                className="h-3.5 w-3.5 shrink-0 text-accent"
                weight="duotone"
                aria-hidden="true"
              />
              <span>{language.toUpperCase()}</span>
            </button>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls={drawerId}
              aria-haspopup="dialog"
              aria-label={
                isOpen
                  ? tr("Tutup menu navigasi", "Close navigation menu", language)
                  : tr("Buka menu navigasi", "Open navigation menu", language)
              }
              className={cn(
                "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border",
                "transition-[color,background-color,border-color,box-shadow,transform] duration-200 active:scale-[0.94]",
                focusRing,
                isOpen
                  ? "glass-accent text-accent-foreground"
                  : "glass-control text-foreground hover:text-accent",
              )}
            >
              <span className="relative flex h-5 w-5 items-center justify-center">
                <SquaresFour
                  weight="duotone"
                  aria-hidden="true"
                  className={cn(
                    "absolute h-[19px] w-[19px] transition-[opacity,transform] duration-200",
                    isOpen ? "scale-75 rotate-45 opacity-0" : "scale-100 rotate-0 opacity-100",
                  )}
                />
                <X
                  weight="bold"
                  aria-hidden="true"
                  className={cn(
                    "absolute h-[18px] w-[18px] transition-[opacity,transform] duration-200",
                    isOpen ? "scale-100 rotate-0 opacity-100" : "scale-75 -rotate-45 opacity-0",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Backdrop Overlay */}
      <div
        aria-hidden="true"
        data-open={isOpen}
        onClick={() => {
          setIsOpen(false);
          triggerRef.current?.focus();
        }}
        className="sheet-backdrop fixed inset-0 z-40 bg-navy-deep/40 backdrop-blur-sm md:hidden"
      />

      {/* Luxury Floating Glass Command Navigation Sheet */}
      <div
        ref={sheetRef}
        id={drawerId}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-hidden={!isOpen}
        inert={!isOpen}
        data-open={isOpen}
        className={cn(
          "mobile-sheet-panel glass-panel fixed left-1/2 top-[calc(4.65rem+env(safe-area-inset-top))] z-50 md:hidden",
          "w-[calc(100%-1.5rem)] max-w-md max-h-[calc(100dvh-5.5rem-env(safe-area-inset-top))] overflow-y-auto",
          "rounded-[28px] border p-3.5",
        )}
      >
        <h2 id={titleId} className="sr-only">
          {tr("Menu Navigasi Utama", "Primary Navigation Menu", language)}
        </h2>

        {/* Compact Identity Header inside Popup */}
        <div className="mb-3 flex items-center justify-between gap-3 rounded-[18px] border border-border/70 bg-background/55 dark:bg-background/35 px-3 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={profileUrl}
              alt=""
              aria-hidden="true"
              className="h-9 w-9 shrink-0 rounded-full border border-accent/50 object-cover"
            />
            <div className="min-w-0 leading-tight">
              <p className="truncate font-display text-xs font-semibold text-foreground">
                Muhammad Luthfi Abdillah
              </p>
              <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                AI Agent · QA · Full-Stack
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            {tr("Tersedia", "Available", language)}
          </span>
        </div>

        {/* Navigation Links: Featured Home + Balanced 2x3 Symmetrical Grid */}
        <nav
          aria-label={tr("Navigasi utama", "Primary navigation", language)}
          className="space-y-2"
        >
          <Link
            ref={firstNavRef}
            to={homeItem.to}
            onClick={() => setIsOpen(false)}
            aria-current={isHomeActive ? "page" : undefined}
            className={cn(
              "group flex min-h-[52px] items-center justify-between gap-3 rounded-[18px] border px-3 py-2.5",
              "transition-[color,background-color,border-color,transform] duration-200 active:scale-[0.98]",
              focusRing,
              isHomeActive
                ? "border-accent/60 bg-accent/14 text-accent shadow-xs"
                : "border-border/65 bg-background/50 dark:bg-background/35 text-foreground hover:border-accent/40 hover:bg-secondary/75",
            )}
          >
            <span className="flex min-w-0 items-center gap-3">
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                  isHomeActive
                    ? "bg-accent text-accent-foreground shadow-xs"
                    : "bg-accent/12 text-accent",
                )}
              >
                <HomeIcon className="h-[18px] w-[18px]" weight="duotone" aria-hidden="true" />
              </span>
              <span className="truncate font-display text-sm font-semibold">
                {tr(homeItem.id, homeItem.en, language)}
              </span>
            </span>
            <ArrowUpRight
              className={cn(
                "h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                isHomeActive ? "text-accent" : "text-muted-foreground",
              )}
              weight="bold"
              aria-hidden="true"
            />
          </Link>

          <div className="grid grid-cols-2 gap-2">
            {gridItems.map((item, idx) => {
              const isActive = idx + 1 === matchedIndex;
              const Icon = item.icon;
              const label = tr(item.id, item.en, language);

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group flex min-h-[54px] items-center gap-2.5 rounded-[18px] border px-2.5 py-2",
                    "transition-[color,background-color,border-color,transform] duration-200 active:scale-[0.97]",
                    focusRing,
                    isActive
                      ? "border-accent/60 bg-accent/14 text-accent shadow-xs"
                      : "border-border/65 bg-background/50 dark:bg-background/35 text-foreground hover:border-accent/40 hover:bg-secondary/75",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                      isActive
                        ? "bg-accent text-accent-foreground shadow-xs"
                        : "bg-accent/12 text-accent group-hover:bg-accent/18",
                    )}
                  >
                    <Icon className="h-[18px] w-[18px]" weight="duotone" aria-hidden="true" />
                  </span>
                  <span className="truncate text-[13px] font-semibold">{label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Footer Quick Preferences Strip */}
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/60 pt-2.5 px-1 text-[11px] text-muted-foreground">
          <span>
            {theme === "light"
              ? tr("Mode Terang", "Light Mode", language)
              : tr("Mode Gelap", "Dark Mode", language)}
            {mode === "auto" ? " · Auto" : ""}
          </span>
          <span className="font-medium text-foreground/75">
            {language === "id" ? "Bahasa Indonesia" : "English"}
          </span>
        </div>
      </div>
    </>
  );
}
