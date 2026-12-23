import { createFileRoute } from "@tanstack/react-router";
import {
  Briefcase,
  MapPin,
  CalendarBlank,
  Buildings,
  Sparkle,
  GraduationCap,
  Target,
  type Icon,
} from "@phosphor-icons/react";
import { useLanguage, t as tr, type Language } from "@/contexts/language-context";
import { type Bilingual, experiences } from "@/data/experiences";
import { homepageData } from "@/data/homepage";

export const Route = createFileRoute("/career")({
  head: () => ({
    meta: [
      { title: "Karier & Magang — Muhammad Luthfi Abdillah" },
      {
        name: "description",
        content:
          "Timeline pengalaman kerja, magang, freelance, dan pendidikan Muhammad Luthfi Abdillah di bidang Full-Stack Development, Quality Assurance, dan AI Agent lintas sektor manufaktur, kesehatan, dan pendidikan.",
      },
      { property: "og:title", content: "Karier & Pendidikan — Muhammad Luthfi Abdillah" },
      {
        property: "og:description",
        content:
          "Pengalaman QA, magang, freelance Full-Stack Developer, serta riwayat pendidikan S1 Teknologi Informasi.",
      },
    ],
  }),
  loader: () => experiences,
  component: CareerPage,
});

function pick(b: Bilingual, lang: Language) {
  return tr(b.id, b.en, lang);
}

function CareerPage() {
  const { language } = useLanguage();
  const data = Route.useLoaderData();

  return (
    <div className="mx-auto max-w-5xl py-6 sm:py-10 md:py-14">
      <header className="mb-8 sm:mb-10 md:mb-14">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          {tr("Karier & Magang", "Career & Internships", language)}
        </p>
        <h1 className="mt-2 text-balance font-display text-fluid-title font-bold text-foreground">
          {tr("Perjalanan Profesional", "Professional Journey", language)}
        </h1>
        <p className="mt-3 sm:mt-4 max-w-2xl text-pretty text-sm sm:text-base text-muted-foreground">
          {tr(
            "Pengalaman Quality Assurance, magang, dan freelance lintas sektor manufaktur, kesehatan, dan pendidikan.",
            "Quality Assurance, internship, and freelance experience across manufacturing, healthcare, and education.",
            language,
          )}
        </p>
      </header>

      <ol className="relative flex flex-col gap-6 sm:gap-8">
        {data.map((exp, idx) => {
          const isLast = idx === data.length - 1;
          return (
            <li key={exp.id ?? idx} className="relative flex gap-3.5 sm:gap-5 md:gap-6">
              <div className="relative flex w-6 sm:w-7 shrink-0 flex-col items-center">
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-[43px] sm:top-[51px] -bottom-[45px] sm:-bottom-[57px] w-[2px] -translate-x-1/2 bg-accent/45 dark:bg-accent/55"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="glass-control relative z-10 mt-5 sm:mt-6 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full border-2 border-accent"
                >
                  <Briefcase className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-accent" weight="duotone" />
                </span>
              </div>

              <article className="glass-card-interactive min-w-0 flex-1 rounded-2xl border p-4 sm:p-6 md:p-8 transition-[transform,background-color,border-color,box-shadow] duration-200 hover:-translate-y-0.5">
                <div className="flex flex-wrap items-start justify-between gap-2.5 sm:gap-3">
                  <div className="min-w-0">
                    <h2 className="font-display text-base sm:text-lg md:text-xl font-bold leading-snug text-foreground">
                      {pick(exp.role, language)}
                    </h2>
                    <p className="mt-1 flex items-center gap-2 text-xs sm:text-sm font-medium text-accent">
                      <Buildings className="h-4 w-4 shrink-0" weight="duotone" aria-hidden="true" />
                      <span>{exp.company}</span>
                    </p>
                  </div>
                  <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-accent">
                    {pick(exp.status, language)}
                  </span>
                </div>

                <div className="mt-3.5 sm:mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-3 py-1 tabular-nums">
                    <CalendarBlank
                      className="h-3.5 w-3.5 shrink-0"
                      weight="duotone"
                      aria-hidden="true"
                    />
                    {pick(exp.period, language)} · {pick(exp.duration, language)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-3 py-1">
                    <MapPin className="h-3.5 w-3.5 shrink-0" weight="duotone" aria-hidden="true" />
                    {exp.location} · {pick(exp.workType, language)}
                  </span>
                </div>

                <div className="mt-5 sm:mt-6 grid gap-5 md:grid-cols-3">
                  <Section
                    icon={Target}
                    title={tr("Tugas", "Tasks", language)}
                    items={exp.tasks.map((b) => pick(b, language))}
                  />
                  <Section
                    icon={GraduationCap}
                    title={tr("Yang Dipelajari", "Key Learnings", language)}
                    items={exp.learnings.map((b) => pick(b, language))}
                  />
                  <Section
                    icon={Sparkle}
                    title={tr("Dampak", "Impact", language)}
                    items={exp.impact.map((b) => pick(b, language))}
                  />
                </div>
              </article>
            </li>
          );
        })}
      </ol>

      <section className="mt-12 sm:mt-16">
        <div className="mb-5 sm:mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            {tr("Pendidikan", "Education", language)}
          </p>
          <h2 className="mt-1 font-display text-fluid-section font-bold text-foreground">
            {tr("Latar Belakang Akademik", "Academic Background", language)}
          </h2>
        </div>

        <article className="glass-card rounded-2xl border p-4 sm:p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-2.5 sm:gap-3">
            <div className="min-w-0">
              <h3 className="font-display text-base sm:text-lg md:text-xl font-bold leading-snug text-foreground">
                {homepageData.education.institution}
              </h3>
              <p className="mt-1 flex items-center gap-2 text-xs sm:text-sm font-medium text-accent">
                <GraduationCap className="h-4 w-4 shrink-0" weight="duotone" aria-hidden="true" />
                <span>
                  {pick(homepageData.education.degree, language)} · {tr("IPK", "GPA", language)}{" "}
                  {homepageData.education.gpa}
                </span>
              </p>
            </div>
            <span className="rounded-full border border-border bg-background/70 px-3 py-1 text-xs tabular-nums text-muted-foreground">
              {homepageData.education.period}
            </span>
          </div>

          <p className="mt-4 text-xs sm:text-sm leading-relaxed text-muted-foreground">
            {pick(homepageData.education.focus, language)}
          </p>

          <ul className="mt-4 space-y-2">
            {homepageData.education.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex gap-2 text-xs sm:text-[13px] leading-relaxed text-foreground/85"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{pick(item, language)}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}

function Section({ icon: Icon, title, items }: { icon: Icon; title: string; items: string[] }) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/12 text-accent"
        >
          <Icon className="h-4 w-4" weight="duotone" />
        </span>
        <h3 className="text-[11px] font-semibold uppercase tracking-widest text-foreground">
          {title}
        </h3>
      </div>
      <ul className="mt-3 space-y-2">
        {items.map((it, i) => (
          <li
            key={i}
            className="flex gap-2 text-xs sm:text-[13px] leading-relaxed text-muted-foreground"
          >
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
