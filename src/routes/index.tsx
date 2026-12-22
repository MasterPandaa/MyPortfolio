import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Robot,
  Database,
  Layout,
  EnvelopeSimple,
  Palette,
  HardDrives,
  ShieldCheck,
  Wrench,
  type Icon,
} from "@phosphor-icons/react";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { homepageData } from "@/data/homepage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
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
    ],
  }),
  loader: () => homepageData,
  component: Index,
});

const iconMap: Record<string, Icon> = {
  Bot: Robot,
  ShieldCheck,
  Layout,
  Server: HardDrives,
  Database,
  Palette,
  Wrench,
};

function Index() {
  const data = Route.useLoaderData();
  const { language } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl py-4 sm:py-8 md:py-14">
      {/* Hero */}
      <section className="glass-card relative overflow-hidden rounded-2xl sm:rounded-3xl border px-5 py-6 sm:p-8 md:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-navy/10 blur-3xl"
        />

        <div className="relative">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/65 dark:bg-background/45 px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>{tr(data.available.id, data.available.en, language)}</span>
          </div>

          {/* Name */}
          <h1 className="mt-3 sm:mt-4 text-balance font-display text-fluid-hero font-bold text-foreground">
            {data.name}
          </h1>

          {/* Subtitle */}
          <p className="mt-2 sm:mt-3 text-sm sm:text-base md:text-xl font-medium text-accent">
            {tr(data.subtitle.id, data.subtitle.en, language)}
          </p>

          {/* Description */}
          <p className="mt-3 sm:mt-4 md:mt-5 max-w-3xl text-pretty text-sm sm:text-base leading-relaxed text-muted-foreground">
            {tr(data.description.id, data.description.en, language)}
          </p>

          {/* Key facts */}
          <div className="mt-5 md:mt-6 flex flex-wrap gap-2.5 sm:gap-3">
            <div className="rounded-xl sm:rounded-2xl border border-border/80 bg-background/65 dark:bg-background/45 px-3.5 py-2 sm:px-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {tr("Pendidikan", "Education", language)}
              </p>
              <p className="mt-0.5 text-sm sm:text-base font-semibold text-foreground">
                {tr(data.education.degree.id, data.education.degree.en, language)} ·{" "}
                {data.education.institution}
              </p>
              <p className="text-[11px] sm:text-xs tabular-nums text-muted-foreground">
                {data.education.period} · {tr("IPK", "GPA", language)} {data.gpa}
              </p>
            </div>
            <div className="rounded-xl sm:rounded-2xl border border-border/80 bg-background/65 dark:bg-background/45 px-3.5 py-2 sm:px-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {tr("Domisili", "Based in", language)}
              </p>
              <p className="mt-0.5 text-sm sm:text-base font-semibold text-foreground">
                {tr(data.location.id, data.location.en, language)}
              </p>
            </div>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="mt-6 md:mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              to="/projects"
              className="glass-accent inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border px-6 text-sm font-semibold text-accent-foreground transition-[background-color,box-shadow,transform] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span>{tr("Lihat Proyek", "View Projects", language)}</span>
              <ArrowRight className="h-4 w-4 shrink-0" weight="bold" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="glass-control inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border px-6 text-sm font-medium text-foreground transition-[color,background-color,border-color,box-shadow,transform] hover:text-accent active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <EnvelopeSimple
                className="h-[18px] w-[18px] shrink-0"
                weight="duotone"
                aria-hidden="true"
              />
              <span>{tr("Hubungi Saya", "Contact Me", language)}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="mt-10 md:mt-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4 px-0.5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              {tr("Keahlian", "Skills", language)}
            </p>
            <h2 className="mt-1 text-balance font-display text-fluid-section font-bold text-foreground">
              {tr("Tools & Stack", "Tools & Stack", language)}
            </h2>
          </div>
          <p className="max-w-sm text-xs sm:text-sm text-muted-foreground">
            {tr(
              "Stack dan tools utama untuk AI, QA, Data, serta pengembangan web & mobile.",
              "Core stack and tools for AI, QA, Data, and web & mobile engineering.",
              language,
            )}
          </p>
        </div>

        <div className="mt-5 md:mt-8 grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {data.skillGroups.map((group) => {
            const Icon = iconMap[group.iconName] ?? Wrench;
            return (
              <div
                key={group.id}
                className="glass-card-interactive rounded-2xl border p-4 sm:p-5 md:p-6 transition-[background-color,border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5"
              >
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 md:h-11 md:w-11 items-center justify-center rounded-xl bg-accent/12 text-accent"
                >
                  <Icon className="h-5 w-5" weight="duotone" />
                </div>
                <h3 className="mt-3.5 md:mt-4 font-display text-sm sm:text-base font-semibold text-foreground">
                  {tr(group.id, group.en, language)}
                </h3>
                <div className="mt-3 md:mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-background/70 px-2.5 py-1 text-[11px] sm:text-xs font-medium text-foreground/85"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
