import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Sun, MoonStars, Translate } from "@phosphor-icons/react";
import profileUrl from "@/assets/profile-avatar.png?url";
import { navItems, isRouteActive } from "@/data/navigation";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { useTheme } from "@/contexts/theme-context";
import { cn } from "@/lib/utils";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function Bubble({
  children,
  label,
  onClick,
  active,
  size = "md",
  as = "button",
  to,
}: {
  children: ReactNode;
  label: string;
  onClick?: () => void;
  active?: boolean;
  size?: "sm" | "md" | "lg";
  as?: "button" | "link";
  to?: string;
}) {
  const dims =
    size === "lg"
      ? "h-14 w-14 [@media(min-height:740px)]:h-16 [@media(min-height:740px)]:w-16"
      : size === "sm"
        ? "h-10 w-10 [@media(min-height:740px)]:h-11 [@media(min-height:740px)]:w-11"
        : "h-10 w-10 [@media(min-height:740px)]:h-12 [@media(min-height:740px)]:w-12";

  const base = cn(
    "group/bubble relative flex shrink-0 items-center justify-center rounded-full border",
    "glass-control text-foreground/90",
    "transition-[transform,color,background-color,border-color,box-shadow] duration-200 ease-out",
    "hover:scale-105 hover:text-accent active:scale-[0.95]",
    focusRing,
    active &&
      "bg-accent/20 dark:bg-accent/28 text-accent border-accent/80 shadow-md shadow-accent/20 ring-2 ring-accent/35 ring-offset-2 ring-offset-background",
    dims,
  );

  const content = (
    <>
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-full ml-3.5 whitespace-nowrap rounded-full",
          "glass-panel border px-3 py-1 text-xs font-semibold text-popover-foreground",
          "opacity-0 -translate-x-2 scale-95 transition-[opacity,transform] duration-200 [transition-timing-function:var(--ease-expo)]",
          "group-hover/bubble:opacity-100 group-hover/bubble:translate-x-0 group-hover/bubble:scale-100",
          "group-focus-visible/bubble:opacity-100 group-focus-visible/bubble:translate-x-0 group-focus-visible/bubble:scale-100",
        )}
      >
        {label}
      </span>
    </>
  );

  if (as === "link" && to) {
    return (
      <Link to={to} className={base} aria-label={label} aria-current={active ? "page" : undefined}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={base} aria-label={label}>
      {content}
    </button>
  );
}

export function BubbleSidebar() {
  const { language, toggle: toggleLang } = useLanguage();
  const { theme, mode, toggle: toggleTheme } = useTheme();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const langLabel = tr(
    "ID — Ganti bahasa ke Inggris",
    "EN — Switch language to Indonesian",
    language,
  );

  const themeLabel =
    theme === "light"
      ? mode === "auto"
        ? tr("Tema Auto (Terang) — ubah ke gelap", "Auto Theme (Light) — switch to dark", language)
        : tr("Tema Terang — ubah ke gelap", "Light Theme — switch to dark", language)
      : mode === "auto"
        ? tr("Tema Auto (Gelap) — ubah ke terang", "Auto Theme (Dark) — switch to light", language)
        : tr("Tema Gelap — ubah ke terang", "Dark Theme — switch to light", language);

  return (
    <aside
      aria-label={tr("Bilah navigasi", "Navigation sidebar", language)}
      className={cn(
        "fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 md:flex flex-col items-center",
        "max-h-[calc(100dvh-1.5rem)] gap-1.5 [@media(min-height:740px)]:gap-2.5",
        "glass-nav rounded-full border",
        "px-2 py-3 [@media(min-height:740px)]:px-2.5 [@media(min-height:740px)]:py-4",
      )}
    >
      {/* Profile */}
      <Link
        to="/"
        aria-label={tr("Profil", "Profile", language)}
        className={cn(
          "group/profile relative flex shrink-0 items-center justify-center rounded-full",
          "h-12 w-12 [@media(min-height:740px)]:h-15 [@media(min-height:740px)]:w-15",
          "border-2 border-accent/80 dark:border-accent/50 bg-white text-primary-foreground",
          "shadow-md transition-[transform,box-shadow,border-color] duration-200 ease-out hover:scale-105 hover:border-accent",
          "hover:shadow-[0_0_20px_color-mix(in_oklab,var(--accent)_40%,transparent)]",
          focusRing,
        )}
      >
        <img
          src={profileUrl}
          alt="Muhammad Luthfi Abdillah"
          className="h-full w-full rounded-full object-cover"
        />
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute left-full ml-3.5 whitespace-nowrap rounded-full",
            "glass-panel border px-3 py-1 text-xs font-semibold text-popover-foreground",
            "opacity-0 -translate-x-2 scale-95 transition-[opacity,transform] duration-200 [transition-timing-function:var(--ease-expo)]",
            "group-hover/profile:opacity-100 group-hover/profile:translate-x-0 group-hover/profile:scale-100",
            "group-focus-visible/profile:opacity-100 group-focus-visible/profile:translate-x-0 group-focus-visible/profile:scale-100",
          )}
        >
          {tr("Profil", "Profile", language)}
        </span>
      </Link>

      {/* Language + Theme */}
      <div className="flex flex-col items-center gap-1.5 [@media(min-height:740px)]:gap-2">
        <Bubble label={langLabel} onClick={toggleLang} size="sm">
          <div className="flex items-center gap-0.5 text-[10px] font-bold">
            <Translate className="h-3.5 w-3.5 shrink-0" weight="duotone" aria-hidden="true" />
            <span>{language.toUpperCase()}</span>
          </div>
        </Bubble>
        <Bubble label={themeLabel} onClick={toggleTheme} size="sm">
          <span className="relative flex items-center justify-center">
            {theme === "light" ? (
              <Sun className="h-[18px] w-[18px] shrink-0" weight="duotone" aria-hidden="true" />
            ) : (
              <MoonStars
                className="h-[18px] w-[18px] shrink-0"
                weight="duotone"
                aria-hidden="true"
              />
            )}
            {mode === "auto" && (
              <span
                aria-hidden="true"
                className="absolute -bottom-1 -right-1 h-1.5 w-1.5 rounded-full bg-accent ring-1 ring-card"
              />
            )}
          </span>
        </Bubble>
      </div>

      {/* Separator */}
      <div className="h-px w-7 shrink-0 bg-border/80" aria-hidden="true" />

      {/* Menu bubbles */}
      <nav
        aria-label={tr("Navigasi utama", "Primary navigation", language)}
        className="flex flex-col items-center gap-1.5 [@media(min-height:740px)]:gap-2"
      >
        {navItems.map((item) => {
          const active = isRouteActive(item.to, pathname);
          const Icon = item.icon;
          return (
            <Bubble
              key={item.to}
              as="link"
              to={item.to}
              label={tr(item.id, item.en, language)}
              active={active}
            >
              <Icon
                className="h-[19px] w-[19px] [@media(min-height:740px)]:h-5 [@media(min-height:740px)]:w-5 shrink-0"
                weight="duotone"
                aria-hidden="true"
              />
            </Bubble>
          );
        })}
      </nav>
    </aside>
  );
}
