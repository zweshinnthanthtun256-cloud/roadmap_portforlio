import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

/** Shared header for inner pages — consistent, bold, server-rendered for fast LCP. */
export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border/70">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-fade-b absolute inset-0 opacity-70" />
        <div className="absolute -top-48 right-[-8%] size-[440px] rounded-full bg-accent/12 blur-3xl" />
        <div className="absolute -top-24 left-[8%] size-[300px] rounded-full bg-accent-2/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-14 sm:pb-16 sm:pt-20 lg:px-8">
        <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2">
          <span className="relative flex size-1.5" aria-hidden="true">
            <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-accent-2" />
            <span className="relative inline-flex size-1.5 rounded-full bg-accent-2" />
          </span>
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.35rem]">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-7">{children}</div> : null}
      </div>
    </section>
  );
}
