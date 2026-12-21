import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import {
  THEME_STORAGE_KEY,
  applyThemeToDocument,
  readStoredThemeMode,
  resolveAdaptiveTheme,
  resolveThemeFromMode,
  type Theme,
  type ThemeMode,
} from "@/lib/theme";

export type { Theme, ThemeMode };

interface ThemeContextValue {
  /** Resolved active visual theme ("light" | "dark") */
  theme: Theme;
  /** User preference mode ("auto" follows OS + local hour, or pinned "light" | "dark") */
  mode: ThemeMode;
  setMode: (m: ThemeMode) => void;
  setTheme: (t: Theme) => void;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>("auto");
  const [theme, setThemeState] = useState<Theme>("light");

  // Sync on mount with stored preference or adaptive (OS + time)
  useEffect(() => {
    const initialMode = readStoredThemeMode();
    const resolved = resolveThemeFromMode(initialMode);
    setModeState(initialMode);
    setThemeState(resolved);
    applyThemeToDocument(resolved, initialMode);
  }, []);

  // Live adaptation when in "auto" mode (OS change, time-of-day boundary, tab visibility, cross-tab storage)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const syncAdaptive = () => {
      if (mode !== "auto") return;
      const next = resolveAdaptiveTheme();
      setThemeState(next);
      applyThemeToDocument(next, "auto");
    };

    const mediaQuery = window.matchMedia?.("(prefers-color-scheme: dark)");
    mediaQuery?.addEventListener?.("change", syncAdaptive);

    const handleVisibility = () => {
      if (document.visibilityState === "visible") syncAdaptive();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const handleStorage = (e: StorageEvent) => {
      if (e.key !== THEME_STORAGE_KEY) return;
      const nextMode: ThemeMode =
        e.newValue === "light" || e.newValue === "dark" ? e.newValue : "auto";
      const nextTheme = resolveThemeFromMode(nextMode);
      setModeState(nextMode);
      setThemeState(nextTheme);
      applyThemeToDocument(nextTheme, nextMode);
    };
    window.addEventListener("storage", handleStorage);

    // Check local hour boundary every 5 minutes when in auto mode
    const intervalId = mode === "auto" ? window.setInterval(syncAdaptive, 5 * 60 * 1000) : null;

    return () => {
      mediaQuery?.removeEventListener?.("change", syncAdaptive);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("storage", handleStorage);
      if (intervalId !== null) window.clearInterval(intervalId);
    };
  }, [mode]);

  const setMode = useCallback((nextMode: ThemeMode) => {
    const resolved = resolveThemeFromMode(nextMode);
    setModeState(nextMode);
    setThemeState(resolved);
    applyThemeToDocument(resolved, nextMode);
    if (typeof window !== "undefined") {
      try {
        if (nextMode === "auto") {
          window.localStorage.removeItem(THEME_STORAGE_KEY);
        } else {
          window.localStorage.setItem(THEME_STORAGE_KEY, nextMode);
        }
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  const setTheme = useCallback(
    (t: Theme) => {
      setMode(t);
    },
    [setMode],
  );

  // Two-state comfort toggle that reverts to "auto" when toggling back to the adaptive theme
  const toggle = useCallback(() => {
    const target: Theme = theme === "light" ? "dark" : "light";
    const adaptive = resolveAdaptiveTheme();
    if (target === adaptive) {
      setMode("auto");
    } else {
      setMode(target);
    }
  }, [theme, setMode]);

  return (
    <ThemeContext.Provider value={{ theme, mode, setMode, setTheme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
