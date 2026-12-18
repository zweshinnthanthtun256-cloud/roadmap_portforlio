import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CircleDashed,
  Compass,
  Flag,
  Info,
  Map,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { TechTag } from "@/components/shared/tech-tag";
import { Badge } from "@/components/ui/badge";
import { currentPosition, journeyPhases, roadmapDisclaimer } from "@/lib/journey";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Engineering Journey",
  description:
    "The professional development roadmap of Zwe Shin Thant Htun: 2027 full-stack developer + cloud foundation, 2028 cloud engineer + data engineering foundation, 2029 professional cloud data engineer.",
  path: "/journey",
});

const phaseAccents = [
  "from-blue-500 to-cyan-400",
  "from-sky-500 to-cyan-300",
  "from-cyan-500 to-emerald-400",
] as const;

const principles = [
  {
    icon: Terminal,
    title: "Learn by building",
    description:
      "Every topic becomes a small lab, a repository or a deployed environment. Notebooks and tutorials are the start — working systems are the proof.",
  },
  {
    icon: BookOpen,
    title: "Write it down",
    description:
      "Each milestone turns into a technical article that explains the decision, the failure modes and the cost — teaching is how I check understanding.",
  },
  {
    icon: ShieldCheck,
    title: "Stay honest",
    description:
      "Skills move from Currently Learning to Practicing to Professional Experience only when real work proves it. This page changes when the evidence does.",
  },
] as const;

export default function JourneyPage() {
  return (
    <>
      <PageHero
        eyebrow="Engineering Journey"
        title="From full-stack to cloud data engineer — on purpose."
        description="A three-year professional development roadmap. It shows what I am building toward, the milestones I plan to hit and the technologies I will learn along the way."
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent">2027 · Cloud Foundation</Badge>
          <Badge variant="cyan">2028 · Cloud Engineer</Badge>
          <Badge variant="success">2029 · Cloud Data Engineer</Badge>
          <Badge variant="warning">Roadmap · not completed experience</Badge>
        </div>
      </PageHero>

      <Section>
        <div className="flex items-start gap-3 rounded-2xl border border-warning/30 bg-warning/[0.06] px-5 py-4 text-sm leading-relaxed text-muted">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-warning" />
          <p>
            <span className="font-medium text-foreground">Please read this first.</span>{" "}
            {roadmapDisclaimer}
          </p>
        </div>

        {/* Current position */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <article className="bg-panel-gradient relative isolate h-full overflow-hidden rounded-2xl border border-slate-800/80 p-6 text-slate-200 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-20 -z-10 size-56 rounded-full bg-cyan-400/10 blur-3xl"
              />
              <div className="flex items-center justify-between gap-3">
                <p className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-cyan-300">
                  <span className="relative flex size-1.5" aria-hidden="true">
                    <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-emerald-400" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                  </span>
                  {currentPosition.label}
                </p>
                <span className="text-gradient font-mono text-3xl font-semibold tracking-tighter">
                  {currentPosition.year}
                </span>
              </div>
              <h2 className="mt-5 text-2xl font-semibold leading-snug tracking-tight text-white">
                {currentPosition.title}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-400">
                {currentPosition.summary}
              </p>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                Strengths today
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {currentPosition.strengths.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.05] px-2 py-1 font-mono text-[11px] leading-none text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="shadow-soft flex h-full flex-col justify-center rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent-2">
                The logic of the plan
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-[1.65rem]">
                Depth first, then breadth in the right order.
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    step: "01",
                    title: "Master the application",
                    text: "Production full-stack work is the base. Everything in cloud and data builds on understanding how software actually behaves.",
                  },
                  {
                    step: "02",
                    title: "Operate the platform",
                    text: "Cloud engineering turns deployments into designed, reproducible infrastructure — networking, containers, IaC, CI/CD.",
                  },
                  {
                    step: "03",
                    title: "Move the data",
                    text: "Data engineering combines the two: reliable pipelines and warehouses running on the cloud platform I know how to operate.",
                  },
                ].map((item) => (
                  <div key={item.step} className="rounded-xl border border-border bg-surface-2/40 p-4">
                    <p className="font-mono text-[11px] text-accent-2">{item.step}</p>
                    <h3 className="mt-2 text-sm font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Roadmap headline */}
        <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2">
              <Map aria-hidden="true" className="size-3.5" />
              2027 → 2029
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-[2.15rem]">
              Three years, three deliberate phases.
            </h2>
          </div>
          <p className="inline-flex items-center gap-2 text-xs text-subtle">
            <CircleDashed aria-hidden="true" className="size-3.5" />
            Dashed circles mark planned milestones
          </p>
        </div>

        <ol className="mt-8 grid gap-5 lg:grid-cols-3">
          {journeyPhases.map((phase, index) => (
            <li key={phase.year} className="h-full">
              <Reveal delay={index * 0.08} className="h-full">
                <article className="shadow-soft relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface">
                  <div
                    aria-hidden="true"
                    className={`h-1 w-full bg-gradient-to-r ${phaseAccents[index % phaseAccents.length]}`}
                  />
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent-2">
                          {phase.code} · {phase.phase}
                        </p>
                        <p className="text-gradient mt-2 font-mono text-[3.4rem] font-semibold leading-none tracking-tighter">
                          {phase.year}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-warning/30 bg-warning/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-warning">
                        <Flag aria-hidden="true" className="size-3" />
                        Planned
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight">
                      {phase.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{phase.summary}</p>

                    <p className="mt-5 rounded-lg border border-border bg-surface-2/40 px-3.5 py-2.5 text-[12.5px] leading-snug text-muted">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                        Focus ·{" "}
                      </span>
                      {phase.focus}
                    </p>

                    <div className="mt-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                        Learning milestones
                      </p>
                      <ul className="mt-3.5 space-y-3">
                        {phase.milestones.map((milestone) => (
                          <li key={milestone} className="flex gap-3 text-[13.5px] leading-snug text-foreground/88">
                            <CircleDashed
                              aria-hidden="true"
                              className="mt-0.5 size-4 shrink-0 text-accent-2/80"
                            />
                            {milestone}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                        Technologies
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {phase.technologies.map((tech) => (
                          <TechTag key={tech}>{tech}</TechTag>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto pt-6">
                      <div className="rounded-xl border border-border bg-surface-2/40 p-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                          Outcome by year end
                        </p>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-foreground/88">
                          {phase.outcome}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Principles */}
        <div className="mt-16">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2">
            <Compass aria-hidden="true" className="size-3.5" />
            How I&apos;ll measure progress
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Principles for the road.
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <Reveal key={principle.title} delay={index * 0.06} className="h-full">
                  <div className="shadow-soft h-full rounded-2xl border border-border bg-surface p-6">
                    <span className="flex size-10 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent-2">
                      <Icon aria-hidden="true" className="size-[18px]" />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold tracking-tight">{principle.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{principle.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-2xl border border-border bg-surface/70 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Follow the journey as it happens</h2>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">
              Learning builds and written notes are published as milestones are reached — the blog
              is the public record of this roadmap.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/blog"
              className="bg-brand-gradient inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium text-white transition-[filter] hover:brightness-110"
            >
              Read the blog
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-2"
            >
              See projects
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
