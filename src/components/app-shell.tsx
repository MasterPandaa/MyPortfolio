import type { QueryClient } from "@tanstack/react-query";
import { QueryClientProvider } from "@tanstack/react-query";
import { Outlet } from "@tanstack/react-router";
import { Toaster } from "sonner";

import { LanguageProvider } from "@/contexts/language-context";
import { ThemeProvider, useTheme } from "@/contexts/theme-context";
import { BubbleSidebar } from "@/components/bubble-sidebar";
import { MobileNav } from "@/components/mobile-nav";
import { WaterBackground } from "@/components/water-background";

function ThemedToaster() {
  const { theme } = useTheme();
  return (
    <Toaster
      theme={theme}
      position="bottom-right"
      mobileOffset={{ bottom: 16 }}
      richColors
      closeButton
    />
  );
}

export function AppShell({ queryClient }: { queryClient: QueryClient }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <div className="relative z-0 min-h-dvh bg-transparent text-foreground">
            <WaterBackground />
            <BubbleSidebar />
            <MobileNav />
            <main className="px-4 pt-[calc(5.25rem+env(safe-area-inset-top))] pb-10 sm:px-6 md:pl-28 md:pr-8 md:py-6">
              <Outlet />
            </main>
          </div>
          <ThemedToaster />
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
