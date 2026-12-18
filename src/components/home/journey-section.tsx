import Link from "next/link";
import { ArrowRight, CircleDashed, Info } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { TechTag } from "@/components/shared/tech-tag";
import { journeyPhases, roadmapDisclaimer } from "@/lib/journey";

export function JourneySection() {
  return (
    <Section id="journey">
      <SectionHeading
        index="05"
        eyebrow="Roadmap"
        title="The engineering journey ahead."
        description="A transparent three-year plan: deepen full-stack delivery, move into cloud engineering, then specialise in AWS cloud data engineering."
        action={
          <Link
            href="/journey"
            className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:text-accent-2"
          >
            Explore the journey
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        }
      />

      <div className="mt-8 flex items-start gap-2.5 rounded-xl border border-warning/25 bg-warning/[0.06] px-4 py-3 text-[13px] leading-relaxed text-muted">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-warning" />
        <p>
          <span className="font-medium text-foreground">Planned roadmap.</span> {roadmapDisclaimer}
        </p>
      </div>

      <ol className="mt-6 grid gap-5 lg:grid-cols-3">
        {journeyPhases.map((phase, index) => (
          <li key={phase.year} className="h-full">
            <Reveal delay={index * 0.08} className="h-full">
              <article className="shadow-soft relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent-2">
                      {phase.code} · {phase.phase}
                    </p>
                    <p className="text-gradient mt-2 font-mono text-5xl font-semibold tracking-tighter">
                      {phase.year}
                    </p>
                  </div>
                  <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-subtle">
                    Planned
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight">
                  {phase.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{phase.summary}</p>

                <div className="mt-5 border-t border-border/70 pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                    Key milestones
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {phase.milestones.slice(0, 4).map((milestone) => (
                      <li
                        key={milestone}
                        className="flex gap-2.5 text-[13px] leading-snug text-foreground/85"
                      >
                        <CircleDashed
                          aria-hidden="true"
                          className="mt-0.5 size-3.5 shrink-0 text-subtle"
                        />
                        {milestone}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {phase.technologies.slice(0, 6).map((tech) => (
                      <TechTag key={tech}>{tech}</TechTag>
                    ))}
                    {phase.technologies.length > 6 ? (
                      <span className="px-1 py-1 font-mono text-[11px] text-subtle">
                        +{phase.technologies.length - 6}
                      </span>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
