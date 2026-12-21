<div align="center">

<img src="assets/banner.svg" alt="MyPortfolio Banner" width="100%" />

# MyPortfolio — Muhammad Luthfi Abdillah

**Bilingual (ID/EN) developer portfolio showcasing AI Agent engineering, Software QA, Data Engineering, and Full-Stack builds.**

[![CI](https://github.com/MasterPandaa/MyPortfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/MasterPandaa/MyPortfolio/actions/workflows/ci.yml)
[![Deploy](https://github.com/MasterPandaa/MyPortfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/MasterPandaa/MyPortfolio/actions/workflows/deploy.yml)
[![Live Demo](https://img.shields.io/badge/Live-GitHub%20Pages-0ea5e9?logo=githubpages&logoColor=white)](https://masterpandaa.github.io/MyPortfolio/)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b.svg)](LICENSE)

</div>

---

## Overview

Most developer portfolios are either static single-language templates or heavy bundles that break on mobile. **MyPortfolio** ships a fast, accessible, bilingual (Indonesian & English) React 19 application with dual-target builds (TanStack Start SSR + static SPA for GitHub Pages), adaptive Light/Dark glassmorphism theming, and an interactive canvas water simulation background.

### Key Capabilities

| Area | Implementation |
| --- | --- |
| **Bilingual Runtime (ID / EN)** | Instant client-side language toggle persisted in `localStorage` with `<html lang>` sync across all 7 routes. |
| **Adaptive Theming** | Auto time/system-aware Light & Dark theme switcher with pre-paint script in `index.html` to avoid flash of unstyled content. |
| **Interactive Catalogs** | Filterable, searchable showcases for **23 Projects** (Web, Mobile, UI/UX, Desktop Apps, Browser Extensions), **26 AI & Data items** (Models, Datasets, Scrapers), **8 Achievements**, and **Activity Gallery**. |
| **Accessible Navigation** | Desktop floating bubble sidebar + mobile floating glass island header with focus-trapped command drawer and keyboard-navigable `PillTabs`. |
| **Direct Contact Flow** | Zod-validated contact form backed by FormSubmit with automatic `mailto:` fallback and one-click clipboard copy cards. |

---

## Quickstart (< 60s)

**Prerequisites:** Node.js `>= 20` and `npm`.

```bash
# 1. Clone and install dependencies
git clone https://github.com/MasterPandaa/MyPortfolio.git
cd MyPortfolio
npm install

# 2. Start local dev server
npm run dev

# 3. Verify TypeScript, ESLint, and static SPA production build
npx tsc --noEmit && npm run lint && npm run build:spa
# => 0 TypeScript errors, 0 ESLint errors, dist/ ready for GitHub Pages
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Run Vite development server with hot module replacement. |
| `npm run build` | Build full TanStack Start SSR bundle. |
| `npm run build:spa` | Build static SPA bundle (`vite.config.spa.ts`) for GitHub Pages. |
| `npm run preview:spa` | Preview the static SPA production build locally. |
| `npm run lint` | Run ESLint + Prettier checks across the workspace. |
| `npm run format` | Format all supported files with Prettier. |

---

## Codebase at a Glance

```text
src/
├── routes/              # 7 file-based TanStack Router pages (index, career, projects, ai-data, achievements, activities, contact)
├── data/                # Strongly-typed bilingual content stores (homepage, experiences, projects, ai-data, achievements, activities, contacts, navigation)
├── components/          # Modular cards, detail dialogs, filter sidebar, pill tabs, contact form, bubble sidebar, mobile nav, water canvas
├── contexts/            # LanguageProvider (id/en) & ThemeProvider (auto/light/dark)
└── lib/                 # Theme initialization script, water ripple physics, error reporting, Tailwind class utilities
```

### Tech Stack

- **UI & Framework**: React 19, TypeScript 5.8, TanStack Start / Router / Query
- **Styling & Icons**: Tailwind CSS v4, Phosphor Icons (`@phosphor-icons/react`), Radix UI Dialog, Sonner
- **Validation & Tooling**: Zod, Vite 8, ESLint 9, Prettier 3

---

## Scope & Notes

- **Static Hosting**: Production deployment targets GitHub Pages via `.github/workflows/deploy.yml` (`npm run build:spa`), while SSR entrypoints (`vite.config.ts`, `server.mjs`) remain available for Node deployments.
- **Contact Form**: Uses FormSubmit AJAX endpoint on the client with a `mailto:` fallback if network requests are blocked.
- **Activities Gallery**: Currently uses placeholder imagery (`picsum.photos`) pending final curated photos.

---

## Contributing & License

Contributions, feedback, and issue reports are warmly welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md) for guidelines.

Copyright © 2026 [Muhammad Luthfi Abdillah](https://github.com/MasterPandaa). Released under the [MIT License](LICENSE).
