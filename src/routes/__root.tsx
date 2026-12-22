import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, HeadContent, Scripts } from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { AppShell } from "../components/app-shell";
import { NotFoundComponent, ErrorComponent } from "../components/route-error-boundary";
import { THEME_INIT_SCRIPT } from "../lib/theme";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "color-scheme", content: "light dark" },
      { title: "Muhammad Luthfi Abdillah — AI Agent, QA, Data & Full-Stack Developer" },
      {
        name: "description",
        content:
          "Portofolio Muhammad Luthfi Abdillah — AI Agent Engineer, Quality Assurance, Data & Full-Stack Developer dari Sleman, Yogyakarta.",
      },
      {
        property: "og:title",
        content: "Muhammad Luthfi Abdillah — AI Agent, QA, Data & Full-Stack Developer",
      },
      {
        property: "og:description",
        content:
          "AI Agent Engineer, Quality Assurance, Data & Full-Stack Developer dari Sleman, Yogyakarta.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://luthfiabdl.vercel.app/" },
      { property: "og:image", content: "https://luthfiabdl.vercel.app/og-preview.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://luthfiabdl.vercel.app/og-preview.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return <AppShell queryClient={queryClient} />;
}
