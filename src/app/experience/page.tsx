import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  CloudCog,
  Code2,
  Database,
  GitBranch,
  MapPin,
  Server,
  ShieldCheck,
  Webhook,
  Workflow,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { TechTag } from "@/components/shared/tech-tag";
import { Badge } from "@/components/ui/badge";
import { experience, workingPrinciples, type Responsibility } from "@/lib/experience";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Experience",
  description:
    "Professional experience of Zwe Shin Thant Htun — Full-Stack Developer at AYA Bank, building Laravel applications, REST APIs, database workflows, CI/CD pipelines and Linux deployments.",
  path: "/experience",
});

const responsibilityIcons: Record<Responsibility["icon"], typeof Code2> = {
  code: Code2,
  api: Webhook,
  database: Database,
  workflow: Workflow,
  pipeline: GitBranch,
  server: Server,
};

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Experience"
        title="Production work, described honestly."
        description="My professional experience is concentrated in one place: building and maintaining enterprise applications at AYA Bank. Every detail below is intentionally general to respect confidentiality."
      >
        <div className="flex flex-wrap gap-2">
          <Badge variant="accent">AYA Bank</Badge>
          <Badge variant="default">Full-Stack Developer</Badge>
          <Badge variant="cyan">2025 — Present</Badge>
          <Badge variant="default">Yangon, Myanmar</Badge>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2">
              Professional experience
            </h2>

            <ol className="mt-6 space-y-10">
              {experience.map((role) => (
                <li key={role.id} className="grid grid-cols-[auto_1fr] gap-4 sm:gap-6">
                  <div className="flex flex-col items-center">
                    <span className="bg-brand-gradient flex size-10 shrink-0 items-center justify-center rounded-xl text-white shadow-[0_12px_28px_-14px_rgba(37,99,235,0.9)]">
                      <Briefcase aria-hidden="true" className="size-4" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-3 w-px flex-1 bg-gradient-to-b from-border-strong to-transparent"
                    />
                  </div>

                  <Reveal className="min-w-0">
                    <article className="shadow-soft rounded-2xl border border-border bg-surface p-6 sm:p-8">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="success">Current role</Badge>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle">
                          <CalendarDays aria-hidden="true" className="size-3.5" />
                          {role.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle">
                          <MapPin aria-hidden="true" className="size-3.5" />
                          {role.location}
                        </span>
                      </div>

                      <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-[1.7rem]">
                        {role.role}
                      </h3>
                      <p className="mt-1 text-[15px] font-medium text-accent-2">
                        {role.company} <span className="font-normal text-subtle">· {role.employmentType}</span>
                      </p>

                      <p className="mt-5 text-[15.5px] leading-relaxed text-muted">{role.summary}</p>

                      <div className="mt-8">
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                          Responsibilities
                        </p>
                        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                          {role.responsibilities.map((item) => {
                            const Icon = responsibilityIcons[item.icon];
                            return (
                              <li
                                key={item.title}
                                className="rounded-xl border border-border bg-surface-2/35 p-4"
                              >
                                <div className="flex items-center gap-2.5">
                                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-2">
                                    <Icon aria-hidden="true" className="size-4" />
                                  </span>
                                  <h4 className="text-sm font-semibold tracking-tight text-foreground">
                                    {item.title}
                                  </h4>
                                </div>
                                <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
                                  {item.description}
                                </p>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      <div className="mt-8 border-t border-border/70 pt-5">
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                          Tools &amp; technologies
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {role.stack.map((item) => (
                            <TechTag key={item}>{item}</TechTag>
                          ))}
                        </div>
                      </div>
                    </article>

                    <p className="mt-4 flex items-start gap-2.5 rounded-xl border border-border bg-surface/60 px-4 py-3 text-xs leading-relaxed text-muted">
                      <ShieldCheck
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-accent-2"
                      />
                      {role.confidentialityNote}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>

            <div className="mt-16">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2">
                How I work
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {workingPrinciples.map((principle, index) => (
                  <Reveal key={principle.title} delay={index * 0.06} className="h-full">
                    <div className="shadow-soft h-full rounded-xl border border-border bg-surface p-5">
                      <span className="font-mono text-[11px] text-subtle">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-2 text-[15px] font-semibold tracking-tight">
                        {principle.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-muted">
                        {principle.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-24">
              <Reveal>
                <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                    Role at a glance
                  </p>
                  <dl className="mt-4 divide-y divide-border/60 text-sm">
                    <div className="flex items-center justify-between gap-3 pb-3">
                      <dt className="text-muted">Company</dt>
                      <dd className="font-medium text-foreground">AYA Bank</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 py-3">
                      <dt className="text-muted">Role</dt>
                      <dd className="font-medium text-foreground">Full-Stack Developer</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 py-3">
                      <dt className="text-muted">Period</dt>
                      <dd className="font-medium text-foreground">2025 — Present</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 py-3">
                      <dt className="text-muted">Location</dt>
                      <dd className="font-medium text-foreground">Yangon, Myanmar</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 pt-3">
                      <dt className="text-muted">Type</dt>
                      <dd className="font-medium text-foreground">Full-time</dd>
                    </div>
                  </dl>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="bg-panel-gradient relative overflow-hidden rounded-2xl border border-slate-800/80 p-6 text-slate-200">
                  <span className="flex size-9 items-center justify-center rounded-lg border border-cyan-300/20 bg-cyan-300/10 text-cyan-300">
                    <CloudCog aria-hidden="true" className="size-4" />
                  </span>
                  <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-cyan-300">
                    Where this is heading
                  </p>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-white">
                    From deploying applications to engineering the platform
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    Linux operations and GitLab CI/CD gave me a foundation. The next step is
                    deliberate cloud engineering with AWS, Docker and Terraform, then data
                    engineering on top.
                  </p>
                  <Link
                    href="/journey"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                  >
                    See the 2027 → 2029 roadmap
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
                  <p className="text-sm font-medium text-foreground">Want the one-page version?</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                    My CV covers the same experience, education and certifications in a printable
                    PDF.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:text-accent-2"
                  >
                    Contact me
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
