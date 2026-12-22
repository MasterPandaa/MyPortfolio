import { createFileRoute } from "@tanstack/react-router";
import { ChatCircleDots } from "@phosphor-icons/react";
import { useLanguage, t as tr } from "@/contexts/language-context";
import { contactItems, locationContact } from "@/data/contacts";
import { ContactCard } from "@/components/contact-card";
import { ContactForm } from "@/components/contact-form";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Kontak — Muhammad Luthfi Abdillah" },
      {
        name: "description",
        content:
          "Hubungi Muhammad Luthfi Abdillah lewat form pesan, WhatsApp, email, GitHub, LinkedIn, Kaggle, Instagram, atau Threads.",
      },
      { property: "og:title", content: "Kontak — Muhammad Luthfi Abdillah" },
      {
        property: "og:description",
        content: "Kirim pesan langsung atau terhubung melalui berbagai kanal.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { language } = useLanguage();
  const L = (id: string, en: string) => tr(id, en, language);

  const primary = contactItems.filter((c) => c.primary);
  const social = contactItems.filter((c) => !c.primary);
  const LocationIcon = locationContact.icon;

  return (
    <div className="relative">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-160px] h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-br from-accent-blue/15 via-accent-glow/10 to-transparent blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl py-6 sm:py-10 md:py-14">
        {/* Hero */}
        <header className="mb-6 sm:mb-8 text-center">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-accent">
            {L("Kontak", "Contact")}
          </p>
          <h1 className="mt-2 sm:mt-3 text-balance font-display text-fluid-title font-bold tracking-tight text-foreground">
            {L("Mari Terhubung", "Let's Connect")}
          </h1>
          <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-pretty text-sm sm:text-base text-muted-foreground">
            {L(
              "Terbuka untuk peluang full-time, part-time, maupun freelance project (siap relokasi ke seluruh Indonesia atau remote), serta kolaborasi teknis. Kirim pesan lewat form atau hubungi kanal di samping.",
              "Open to full-time, part-time, and freelance opportunities (open to relocation across Indonesia or remote), as well as technical collaborations. Send a message via the form or reach out on your preferred channel.",
            )}
          </p>
        </header>

        {/* Main split layout */}
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Left — Form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          {/* Right — Contact channels */}
          <aside className="space-y-6 lg:col-span-2">
            <section>
              <h2 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                <ChatCircleDots className="h-4 w-4 shrink-0" weight="duotone" aria-hidden="true" />
                {L("Kontak Langsung", "Direct Contact")}
              </h2>
              <div className="grid gap-3">
                {primary.map((c) => (
                  <ContactCard key={c.id} item={c} />
                ))}
              </div>
            </section>

            <section>
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {L("Media Sosial & Profil", "Social & Profiles")}
              </h2>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 xl:grid-cols-2">
                {social.map((c) => (
                  <ContactCard key={c.id} item={c} />
                ))}
              </div>
            </section>

            <section>
              <div className="glass-card relative flex items-center gap-4 overflow-hidden rounded-2xl border p-4 sm:p-5">
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-15 blur-2xl bg-gradient-to-br",
                    locationContact.gradient,
                  )}
                />
                <div
                  aria-hidden="true"
                  className={cn(
                    "flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 dark:border-white/10 bg-gradient-to-br text-white shadow-sm",
                    locationContact.gradient,
                  )}
                >
                  <LocationIcon className="h-5.5 w-5.5 sm:h-6 sm:w-6" weight="duotone" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                    {L(locationContact.labelId, locationContact.labelEn)}
                  </div>
                  <div className="mt-0.5 font-display text-sm sm:text-base font-semibold text-foreground">
                    {locationContact.value}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {L(locationContact.countryId, locationContact.countryEn)}
                  </div>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
