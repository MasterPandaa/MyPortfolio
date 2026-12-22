# Changelog

All notable changes to **MyPortfolio** are documented in this file.

```mermaid
flowchart LR
    p0["Foundation<br/>React 19 + TanStack"] --> p1["2026-12-21<br/>Bilingual & Glass UI"] --> p2["2026-12-22<br/>Stechoq QA & Biodata"]
```

## [2026-12-22]

### Added & Optimized
- **Stechoq QA Internship**: Added Quality Assurance Intern experience at PT Stechoq Robotika Indonesia (`Aug 2026 – Present`) covering NDA-safe E2E/API/RBAC MES testing, Jira Go/No-Go gating, and Bootcamp STECHOQ × UNU speaker contribution.
- **Tools & Stack Refresh**: Expanded homepage skills across AI Agent/LLM (`MCP`, `Gemini API`, `OpenAI`), Quality Assurance (`E2E`, `Playwright`, `API`, `RBAC`, `Jira`), Web/Mobile/Extensions (`React`, `TypeScript`, `TanStack Start`, `Tailwind CSS`, `Chrome Extensions MV3`), Infrastructure (`PostgreSQL`, `GitHub Actions`), and Data/ML (`Scikit-Learn`, `PyTorch Geometric`, `Pandas`).
- **End-User Biodata README**: Refocused `README.md` solely on personal biodata, career highlights, skills, verified achievements (including **Maganghub Batch 1 Angkatan 2** acceptance), desktop portfolio screenshots, and direct contact links for recruiters and collaborators.
- **Visual Assets & OpenGraph**: Added a 21:9 dark ocean-glass hero banner (`1280×548`), a `1280×640` OpenGraph social preview card (`og-preview.png`), desktop dark/light screenshots, and `og:url`/`og:image`/`twitter:image` tags.
- **Repository Metadata**: Updated package identity to `my-portfolio`, enabled GitHub Discussions routing in issue forms, and curated End-User/role-aligned topics and domain labels.

### Fixed & Cleaned
- **Catalog Count Accuracy**: Corrected **AI & Data** item count from `26` to the verified `15` (6 Models, 5 Datasets, 4 Tools).
- **Career Metadata Sync**: Updated career page metadata and subtitle to reflect Quality Assurance and manufacturing alongside healthcare and education.

### Removed
- **Legacy Vector Banners**: Deleted stale `assets/banner.svg` and `assets/banner-architecture.svg`.
- **README Mobile View & Pending Credentials**: Removed the mobile screenshot preview (`assets/screenshots/mobile-view.png`) and excluded placeholder/incomplete BNSP and HKI entries from `README.md`.
- **GitHub Release**: Removed the `v1.0.0` release and tag to keep the repository presentation focused as a living personal portfolio.

## [2026-12-21]

### Added & Optimized
- **Browser Extension Showcases**: Added **Mimik-Plus** and **Qando — Virtual QR Camera** entries with interactive screenshot galleries.
- **Interactive UI & Navigation**: Added interactive canvas water background simulation, floating mobile glass navigation sheet, and animated pill tab slider.
- **CI Pipeline**: Added GitHub Actions CI workflow verifying TypeScript, ESLint, and static SPA production builds on every push and pull request.
- **Community Health**: Added `LICENSE`, `SECURITY.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, issue forms, and pull request template to reach 100% repository health.

### Fixed & Cleaned
- **Bilingual Copy Synchronization**: Audited Indonesian (KBBI) and English copy across homepage, career timeline, 23 projects, 15 AI & Data items, 8 achievements, 8 activities, contact flow, and HTML metadata.
- **Data Consistency**: Resolved `"TBD"` placeholder fields on freelance marketplace projects, aligned Proxocoris 2025 tier to International, fixed the mismatched Tokopedia Ridge Regression title, and removed internal email tag leakage from contact form toasts.
