import type { CSSProperties, ReactNode } from "react";
import type { Icon } from "@phosphor-icons/react";
import { DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/** Dialog frame: fixed hero + scrollable body + optional pinned action footer. */
export function DetailShell({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  return (
    <DialogContent className="flex max-h-[88dvh] max-w-2xl flex-col gap-0 overflow-hidden p-0 sm:p-0 lg:max-w-3xl">
      <div className="dialog-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {children}
      </div>
      {footer && (
        <div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-border/60 bg-card/80 px-4 py-3 backdrop-blur-md sm:px-6">
          {footer}
        </div>
      )}
    </DialogContent>
  );
}

interface HeroProps {
  gradient: string;
  image?: string;
  mobileImage?: string;
  imageAlt?: string;
  imagePosition?: string;
  scrimColor?: string;
  title: string;
  subtitle?: string;
  badges: ReactNode;
}

/** Flush banner (image/gradient + badges) followed by the title block on the card surface. */
export function DetailHero({
  gradient,
  image,
  mobileImage,
  imageAlt = "",
  imagePosition,
  scrimColor,
  title,
  subtitle,
  badges,
}: HeroProps) {
  return (
    <>
      <div
        className={cn(
          "relative isolate min-h-[168px] w-full overflow-hidden bg-gradient-to-br sm:min-h-[208px]",
          gradient,
        )}
      >
        {image ? (
          mobileImage ? (
            <picture className="contents">
              <source media="(max-width: 639px)" srcSet={mobileImage} />
              <img
                src={image}
                alt={imageAlt}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
                style={imagePosition ? { objectPosition: imagePosition } : undefined}
              />
            </picture>
          ) : (
            <img
              src={image}
              alt={imageAlt}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
              style={imagePosition ? { objectPosition: imagePosition } : undefined}
            />
          )
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.3),transparent_55%)]" />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:18px_18px]"
            />
          </>
        )}
        <div
          aria-hidden="true"
          className="card-image-scrim pointer-events-none absolute inset-x-0 bottom-0 h-[38%]"
          style={scrimColor ? ({ "--scrim-color": scrimColor } as CSSProperties) : undefined}
        />
        <div className="relative flex min-h-[168px] flex-col justify-end p-4 pr-16 sm:min-h-[208px] sm:p-5 sm:pr-16">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">{badges}</div>
        </div>
      </div>
      <div className="px-4 pt-5 sm:px-6 sm:pt-6">
        <DialogTitle className="font-display text-2xl font-bold leading-tight text-balance text-foreground sm:text-3xl">
          {title}
        </DialogTitle>
        {subtitle ? (
          <DialogDescription className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {subtitle}
          </DialogDescription>
        ) : null}
      </div>
    </>
  );
}
export function HeroBadge({ children, dot }: { children: ReactNode; dot?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/35 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md sm:text-xs">
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full", dot)} aria-hidden="true" />}
      {children}
    </span>
  );
}

export function MetaGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}

export function MetaItem({
  icon: MetaIcon,
  label,
  value,
}: {
  icon: Icon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3 transition-colors hover:border-accent/40">
      <div
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10"
      >
        <MetaIcon className="h-[18px] w-[18px] text-accent" weight="duotone" />
      </div>
      <div className="min-w-0">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
        <div className="break-words text-sm font-semibold leading-snug text-foreground">
          {value}
        </div>
      </div>
    </div>
  );
}

export function SectionBlock({
  icon: SectionIcon,
  title,
  children,
}: {
  icon?: Icon;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-7">
      <h4 className="mb-2.5 flex items-center gap-2 font-display text-base font-bold text-foreground">
        {SectionIcon ? (
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/10"
          >
            <SectionIcon className="h-4 w-4 text-accent" weight="duotone" />
          </span>
        ) : (
          <span aria-hidden="true" className="h-4 w-1 rounded-full bg-accent" />
        )}
        {title}
      </h4>
      <div className="sm:pl-9">{children}</div>
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-relaxed text-foreground/85 sm:text-[15px]">{children}</p>;
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((text, i) => (
        <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-foreground/90">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((k) => (
        <span
          key={k}
          className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-accent/50"
        >
          {k}
        </span>
      ))}
    </div>
  );
}

const linkBase =
  "inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98]";

export function ActionLink({
  href,
  icon: LinkIcon,
  children,
}: {
  href: string;
  icon: Icon;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        linkBase,
        "glass-accent text-accent-foreground transition-[background-color,box-shadow,transform]",
      )}
    >
      <LinkIcon className="h-[18px] w-[18px] shrink-0" weight="duotone" aria-hidden="true" />
      {children}
    </a>
  );
}
