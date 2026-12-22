<div align="center">

<img src="assets/hero-banner.png" alt="MyPortfolio — Luthfi Abdillah" width="100%" />

# MyPortfolio

**Bilingual (ID/EN) engineering portfolio built with React 19, TanStack Start, TypeScript, and Tailwind CSS v4. Ships dual-target SSR and static GitHub Pages builds from one codebase.**

[![CI](https://img.shields.io/github/actions/workflow/status/MasterPandaa/MyPortfolio/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/MasterPandaa/MyPortfolio/actions/workflows/ci.yml)
[![Deploy](https://img.shields.io/github/actions/workflow/status/MasterPandaa/MyPortfolio/deploy.yml?branch=main&style=flat-square&label=deploy)](https://github.com/MasterPandaa/MyPortfolio/actions/workflows/deploy.yml)
[![Release](https://img.shields.io/github/v/release/MasterPandaa/MyPortfolio?style=flat-square&color=0ea5e9&label=release)](https://github.com/MasterPandaa/MyPortfolio/releases)
[![Live Demo](https://img.shields.io/badge/Live-GitHub%20Pages-0284c7?style=flat-square&logo=githubpages&logoColor=white)](https://masterpandaa.github.io/MyPortfolio/)
[![i18n](https://img.shields.io/badge/i18n-ID%20%7C%20EN-334155?style=flat-square)](#catalog-inventory)
[![License: MIT](https://img.shields.io/github/license/MasterPandaa/MyPortfolio?style=flat-square&color=0f766e)](LICENSE)

[Live Site](https://masterpandaa.github.io/MyPortfolio/) &bull;
[Screenshots](#screenshots) &bull;
[Features](#five-pains-solved) &bull;
[Architecture](#architecture) &bull;
[Quickstart](#quickstart) &bull;
[Codebase](#codebase-at-a-glance) &bull;
[FAQ](#faq)

</div>

---

## Why This Exists

Most developer portfolios pick one shortcut. Either they ship a static single-language template, or they lock every route behind a heavy Node runtime. **MyPortfolio** avoids both compromises. You get a typed bilingual (Indonesian and English) catalog across 7 routes, pre-paint light/dark glass theming, an interactive canvas water simulation, and dual-target builds that output either a TanStack Start SSR server or a static SPA bundle for GitHub Pages.

## Who Is This For?

| Audience | What They Need | What MyPortfolio Gives Them |
| --- | --- | --- |
| **Recruiters & Hiring Managers** | Scan real builds, roles, publications, and credentials fast on any screen. | Filterable catalogs across 23 projects, 15 AI & Data items, 8 achievements, and 4 roles in Indonesian or English. |
| **React & TanStack Developers** | Reference a clean dual-target setup combining TanStack Router/Start SSR with static hosting. | Working `vite.config.spa.ts` alias pattern that swaps `__root` and mocks `start.ts` without duplicating routes. |
| **Clients & Collaborators** | Reach out with zero friction and verify past delivery across web, mobile, and QA tools. | Direct contact cards with one-click copy plus a Zod-validated form that falls back to `mailto:` if blocked. |

## Five Pains Solved

| Without This Pattern | With MyPortfolio |
| --- | --- |
| Maintaining separate SSR and static SPA route trees drifts out of sync. | `vite.config.spa.ts` aliases `src/routes/__root.tsx` to `src/root.spa.tsx` and mocks `src/start.ts` at build time. One route tree serves both targets. |
| Auto dark mode flashes white before React hydrates. | An inline pre-paint script in `index.html` checks `localStorage`, `prefers-color-scheme`, and local hour before first paint. Zero flash. |
| Bilingual text scattered in JSX causes missing keys and mismatched numbers. | Typed stores under `src/data/` pair `{ id, en }` strings side by side, synced with `localStorage` and `<html lang>` across all 7 routes. |
| Desktop sidebars crowd small phones or lose keyboard focus. | Desktop uses a floating bubble sidebar (`bubble-sidebar.tsx`), while mobile switches to a glass island header with a focus-trapped drawer (`mobile-nav.tsx`) and keyboard-navigable `PillTabs`. |
| Client-side contact forms break silently behind ad blockers or offline firewalls. | `contact-form.tsx` validates inputs with Zod, posts to FormSubmit AJAX, and falls back to a prefilled `mailto:` draft on failure. |

---

## Screenshots

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="assets/screenshots/desktop-dark.png" alt="Desktop Dark Mode Homepage with Water Canvas and Glass Card" width="100%" />
      <br /><sub><b>Desktop Dark (1280&times;800)</b> — Homepage hero, water canvas, and bubble sidebar</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="assets/screenshots/desktop-light.png" alt="Desktop Light Mode Projects Catalog with Category Tabs and Filter" width="100%" />
      <br /><sub><b>Desktop Light (1280&times;800)</b> — Projects catalog, animated pill tabs, and filter bar</sub>
    </td>
  </tr>
  <tr>
    <td colspan="2" align="center" valign="top">
      <img src="assets/screenshots/mobile-view.png" alt="Mobile Dark Mode Homepage with Floating Glass Island Header" width="38%" />
      <br /><sub><b>Mobile Dark (390&times;844)</b> — Floating glass island header and stacked hero card</sub>
    </td>
  </tr>
</table>

---

## Catalog Inventory

Every figure below matches the live data modules inside `src/data/`.

| Section | Source File | Count | Breakdown |
| --- | --- | :---: | --- |
| **Projects** | `src/data/projects.ts` | **23** | 16 Web, 2 UI/UX, 2 Desktop Apps, 1 Mobile, 2 Browser Extensions (`Mimik-Plus`, `Qando`) |
| **AI & Data** | `src/data/ai-data.ts` | **15** | 6 Models, 5 Datasets, 4 Tools |
| **Achievements** | `src/data/achievements.ts` | **8** | 2 Certifications, 2 Awards, 4 Publications |
| **Activities** | `src/data/activities.ts` | **8** | Masonry gallery items (placeholder photography pending final set) |
| **Career** | `src/data/experiences.ts` | **4** | Internship, freelance, and full-stack roles |
| **Routes** | `src/routes/` | **7** | `index`, `career`, `projects`, `ai-data`, `achievements`, `activities`, `contact` |

---

## Quickstart

Requires **Node.js `>= 20`** and `npm`.

```bash
git clone https://github.com/MasterPandaa/MyPortfolio.git
cd MyPortfolio
npm install
npm run dev
# Verify type safety, formatting, linting, and static SPA build:
npx tsc --noEmit && npm run lint && npm run build:spa
# => 0 TypeScript errors, 0 ESLint errors, dist/ built in ~5.6s
```

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR. |
| `npm run build` | Build the TanStack Start SSR bundle. |
| `npm run build:spa` | Build the static SPA bundle (`vite.config.spa.ts`) for GitHub Pages. |
| `npm run preview:spa` | Preview the built static SPA locally. |
| `npm run lint` | Run ESLint and Prettier checks across the repo. |
| `npm run format` | Format supported files with Prettier. |

---

## Architecture

One typed source tree feeds both runtime targets (`vite.config.ts` + `server.mjs` for Node SSR, `vite.config.spa.ts` for static GitHub Pages). On every push to `main`, `.github/workflows/ci.yml` verifies types, lint, and SPA compilation while `.github/workflows/deploy.yml` publishes `dist/` to GitHub Pages.

```mermaid
flowchart LR
    Src["src/routes + src/data"] --> SsrCfg["vite.config.ts (SSR)"]
    Src --> SpaCfg["vite.config.spa.ts (SPA)"]
    SsrCfg --> NodeSrv["server.mjs (Node SSR)"]
    SpaCfg --> Dist["dist/ Static Bundle"]
    Dist --> CI["ci.yml (tsc + lint + build)"]
    Dist --> Pages["deploy.yml (GitHub Pages)"]

    classDef default fill:#0f172a,stroke:#334155,stroke-width:1px,color:#f1f5f9;
    classDef gate fill:#0c4a6e,stroke:#0ea5e9,stroke-width:1.5px,color:#e0f2fe;
    class CI,Pages gate;
```

### Build Output (Verified Locally)

Measured on Vite `v8.1.5` via `npm run build:spa` (4,805 modules transformed in `5.59s`):

| Asset | Raw Size | Gzip Size |
| --- | ---: | ---: |
| `dist/index.html` | `2.57 kB` | `0.92 kB` |
| `dist/assets/index-*.css` | `109.19 kB` | `16.23 kB` |
| `dist/assets/index-*.js` | `834.20 kB` | `240.16 kB` |
| `dist/assets/profile-avatar-*.png` | `84.96 kB` | — |

---

## Codebase at a Glance

Primary modules and approximate line counts from the repository:

- `src/data/projects.ts` (~1,224 lines): Typed catalog for all 23 software, UI/UX, and extension projects.
- `src/components/water-background.tsx` (~853 lines): Interactive canvas water rendering surface with adaptive theme contrast.
- `src/components/mobile-nav.tsx` (~397 lines): Floating glass mobile island header and focus-trapped navigation drawer.
- `src/components/project-detail-dialog.tsx` (~367 lines): Modal detail viewer with gallery navigation and external links.
- `src/data/ai-data.ts` (~363 lines): Typed catalog for 15 ML models, datasets, and data tools.
- `src/components/filter-sidebar.tsx` (~330 lines): Faceted filter controls shared across catalog pages.
- `src/lib/water-simulation.ts` (~284 lines): Grid wave-physics solver driving pointer ripples.
- `src/components/contact-form.tsx` (~255 lines): Zod-validated AJAX form with `mailto:` fallback.
- `src/components/bubble-sidebar.tsx` (~202 lines): Floating desktop navigation dock with theme and language toggles.

### Stack

React 19, TypeScript 5.8, TanStack Start / Router / Query, Tailwind CSS v4, Vite 8, Zod, Radix UI Dialog, Phosphor Icons (`@phosphor-icons/react`), Sonner, ESLint 9, and Prettier 3.

---

## FAQ

<details>
<summary><b>How does one codebase build for both SSR and GitHub Pages?</b></summary>
<br />
Standard <code>npm run build</code> reads <code>vite.config.ts</code> for TanStack Start SSR (served via <code>server.mjs</code>). Static deployment runs <code>npm run build:spa</code> using <code>vite.config.spa.ts</code>, which aliases the SSR root route to <code>src/root.spa.tsx</code>, stubs <code>src/start.ts</code> with <code>src/start.spa.ts</code>, and sets <code>base: "/MyPortfolio/"</code> (or <code>/</code> on Vercel).
</details>

<details>
<summary><b>Can I fork this layout for my own portfolio?</b></summary>
<br />
Yes, under the MIT License. Replace the typed arrays in <code>src/data/</code>, swap <code>src/assets/profile-avatar.png</code> and <code>public/og-preview.png</code>, and update the contact endpoint inside <code>src/components/contact-form.tsx</code> plus metadata in <code>index.html</code>.
</details>

<details>
<summary><b>Why is the JavaScript bundle above Vite's 500 kB warning threshold?</b></summary>
<br />
The static SPA build emits a single entry chunk (<code>834.20 kB</code> raw, <code>240.16 kB</code> gzipped) containing React 19, TanStack Router/Query, Zod, Phosphor Icons, and the full bilingual catalog data. Route-level code splitting is a sensible next step if the dataset grows further.
</details>

---

## Scope & Caveats

- **Placeholder Gallery Photos**: The `Activities` route (`src/data/activities.ts`) still uses `picsum.photos` seeded placeholders until final event photos are ready.
- **Contact Form Transport**: Messages submit via FormSubmit AJAX directly from the browser. Ad blockers or strict firewalls trigger the `mailto:` fallback automatically.
- **Single-Chunk SPA Bundle**: `npm run build:spa` logs Vite's default 500 kB chunk warning (`240.16 kB` gzipped). It builds cleanly and passes CI.
- **Non-Affiliation**: This is an independent personal project by Muhammad Luthfi Abdillah and is not affiliated with or endorsed by TanStack, Vercel, or GitHub.

---

## Contributing & License

Contributions, feedback, and issue reports are warmly welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request and [SECURITY.md](SECURITY.md) for private security reports.

Copyright &copy; 2026 [Muhammad Luthfi Abdillah](https://github.com/MasterPandaa). Released under the [MIT License](LICENSE).
