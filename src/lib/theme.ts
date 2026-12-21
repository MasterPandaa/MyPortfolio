export type Theme = "light" | "dark";
export type ThemeMode = "auto" | Theme;

export const THEME_STORAGE_KEY = "portfolio-theme";

/**
 * Resolves the adaptive theme from OS preference and local access time.
 * Dark when the OS prefers dark OR when accessed during evening/night hours (18:00–05:59).
 */
export function resolveAdaptiveTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  if (prefersDark) return "dark";
  const hour = new Date().getHours();
  return hour >= 18 || hour < 6 ? "dark" : "light";
}

export function resolveThemeFromMode(mode: ThemeMode): Theme {
  return mode === "auto" ? resolveAdaptiveTheme() : mode;
}

export function readStoredThemeMode(): ThemeMode {
  if (typeof window === "undefined") return "auto";
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Ignore storage errors (private browsing / blocked storage)
  }
  return "auto";
}

export function applyThemeToDocument(resolved: Theme, mode: ThemeMode) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", resolved === "dark");
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = mode === "auto" ? resolved : mode;
  }
}

/**
 * Minimal synchronous inline script to prevent FOUC before React hydrates.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");var d=s==="dark"?true:s==="light"?false:(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)||new Date().getHours()>=18||new Date().getHours()<6;document.documentElement.classList.toggle("dark",d);var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=d?"dark":"light";}catch(e){}})();`;
