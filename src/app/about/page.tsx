import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Braces,
  CloudCog,
  DatabaseZap,
  Download,
  GraduationCap,
  Languages,
  MapPin,
  Workflow,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { journeyPhases } from "@/lib/journey";
import {
  certifications,
  education,
  languages,
  quickFacts,
  technicalInterests,
} from "@/lib/profile";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "About",
  description:
    "About Zwe Shin Thant Htun — a full-stack developer at AYA Bank in Yangon building production Laravel applications and growing toward AWS cloud and data engineering.",
  path: "/about",
});

const interestIcons = [CloudCog, DatabaseZap, Braces, Workflow] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Engineer first. Cloud and data next."
        description="I'm Zwe Shin Thant Htun — a full-stack developer at AYA Bank in Yangon, Myanmar, building enterprise software and preparing for a long-term specialisation in AWS cloud data engineering."
      >
        <div className="flex flex-wrap gap-2">
          <Badge variant="accent">Full-Stack Developer</Badge>
          <Badge variant="default">Laravel &amp; PHP</Badge>
          <Badge variant="cyan">Linux &amp; GitLab CI/CD</Badge>
          <Badge variant="warning">Learning AWS, Docker, Terraform, Python</Badge>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-14 lg:col-span-8">
            {/* Professional introduction */}
            <Reveal>
              <section aria-labelledby="about-intro">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2">
                  01 / Professional introduction
                </p>
                <h2 id="about-intro" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Software that has to work on a Monday morning.
                </h2>
                <div className="mt-5 space-y-4 text-[15.5px] leading-relaxed text-muted">
                  <p>
                    I&apos;m a full-stack developer at{" "}
                    <span className="font-medium text-foreground">AYA Bank</span>, where I develop
                    and maintain Laravel applications that support internal banking and
                    loan-related workflows — customer data, request processing, OTP verification and
                    the interfaces staff rely on every day.
                  </p>
                  <p>
                    What I enjoy most is the part of engineering that does not fit in a screenshot:
                    a workflow that handles edge cases calmly, a database that keeps its integrity
                    under real usage, a dependency upgrade that ships without breaking the week, or
                    a production issue that is traced to its root cause.
                  </p>
                  <p>
                    That same discipline is what I&apos;m now applying to cloud and data
                    engineering. My long-term goal is to design and operate AWS data platforms —
                    and because I come from application development, I want to understand every
                    layer from the user interface down to the storage bucket.
                  </p>
                </div>
              </section>
            </Reveal>

            {/* Background + enterprise experience */}
            <Reveal>
              <div className="grid gap-6 md:grid-cols-2">
                <section
                  aria-labelledby="about-background"
                  className="rounded-2xl border border-border bg-surface p-6 shadow-soft"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2">
                    02 / Software development background
                  </p>
                  <h2
                    id="about-background"
                    className="mt-3 text-xl font-semibold tracking-tight"
                  >
                    From fundamentals to full-stack
                  </h2>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                    <p>
                      I started with technical studies at GTI and an early Java desktop project — a
                      Student Registration System built with Swing, JDBC and MySQL — before moving
                      into web development.
                    </p>
                    <p>
                      Since then I&apos;ve worked across the stack: Laravel and PHP on the backend,
                      Vue.js and JavaScript on the front end, and relational databases underneath.
                      I&apos;m currently strengthening React and TypeScript to pair typed front ends
                      with production backends.
                    </p>
                  </div>
                </section>

                <section
                  aria-labelledby="about-enterprise"
                  className="rounded-2xl border border-border bg-surface p-6 shadow-soft"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2">
                    03 / Enterprise development
                  </p>
                  <h2 id="about-enterprise" className="mt-3 text-xl font-semibold tracking-tight">
                    Production discipline at AYA Bank
                  </h2>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                    <p>
                      Enterprise work taught me to respect what already exists. I maintain
                      database-driven applications, develop REST APIs and authentication logic, and
                      carry out Laravel version upgrades with security improvements.
                    </p>
                    <p>
                      I work with GitLab CI/CD pipelines, deploy and troubleshoot on Linux servers
                      and investigate production issues in collaboration with the wider team. All
                      details I share are general and non-confidential.
                    </p>
                  </div>
                </section>
              </div>
            </Reveal>

            {/* Current technical interests */}
            <Reveal>
              <section aria-labelledby="about-interests">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2">
                  04 / Current technical interests
                </p>
                <h2
                  id="about-interests"
                  className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  What I&apos;m studying now
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {technicalInterests.map((interest, index) => {
                    const Icon = interestIcons[index % interestIcons.length] ?? CloudCog;
                    return (
                      <div
                        key={interest.title}
                        className="rounded-xl border border-border bg-surface p-5"
                      >
                        <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent-2">
                          <Icon aria-hidden="true" className="size-4" />
                        </span>
                        <h3 className="mt-4 text-[15px] font-semibold tracking-tight">
                          {interest.title}
                        </h3>
                        <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                          {interest.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-subtle">
                  These are active learning areas. Where a technology is still being learned, it is
                  labelled that way across this site — never presented as professional expertise.
                </p>
              </section>
            </Reveal>

            {/* Career direction */}
            <Reveal>
              <section
                aria-labelledby="about-direction"
                className="rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2">
                      05 / Career direction
                    </p>
                    <h2
                      id="about-direction"
                      className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
                    >
                      A three-year path, stated plainly
                    </h2>
                  </div>
                  <Link
                    href="/journey"
                    className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:text-accent-2"
                  >
                    Full roadmap
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
                <ol className="mt-6 space-y-3">
                  {journeyPhases.map((phase) => (
                    <li
                      key={phase.year}
                      className="flex flex-col gap-1 rounded-xl border border-border bg-surface-2/40 px-4 py-3.5 sm:flex-row sm:items-center sm:gap-5"
                    >
                      <span className="text-gradient shrink-0 font-mono text-2xl font-semibold tracking-tighter sm:w-20">
                        {phase.year}
                      </span>
                      <span className="text-sm font-medium text-foreground">{phase.title}</span>
                      <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.16em] text-subtle sm:block">
                        Planned
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="mt-4 text-xs leading-relaxed text-subtle">
                  This is a professional development roadmap, not completed experience.
                </p>
              </section>
            </Reveal>

            {/* Education */}
            <Reveal>
              <section aria-labelledby="about-education">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2">
                  06 / Education
                </p>
                <h2
                  id="about-education"
                  className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  Education &amp; certifications
                </h2>

                <ol className="mt-6 space-y-4">
                  {education.map((entry) => (
                    <li
                      key={entry.qualification}
                      className="rounded-xl border border-border bg-surface p-5 shadow-soft sm:p-6"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex gap-3">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent-2">
                            <GraduationCap aria-hidden="true" className="size-4" />
                          </span>
                          <div>
                            <h3 className="text-[15px] font-semibold tracking-tight">
                              {entry.qualification}
                            </h3>
                            <p className="mt-0.5 text-sm text-muted">
                              {entry.institution}
                              {entry.location ? ` · ${entry.location}` : ""}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={entry.status === "In progress" ? "cyan" : "default"}>
                            {entry.status}
                          </Badge>
                          <span className="font-mono text-xs text-subtle">{entry.period}</span>
                        </div>
                      </div>
                      {entry.details ? (
                        <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                          {entry.details}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ol>

                <div className="mt-5 flex flex-wrap gap-2">
                  {certifications.map((cert) => (
                    <span
                      key={cert.name}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-[13px] text-foreground/90"
                    >
                      <Award aria-hidden="true" className="size-3.5 text-accent-2" />
                      {cert.name}
                      <span className="text-subtle">· {cert.issuer}</span>
                    </span>
                  ))}
                </div>
              </section>
            </Reveal>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-24">
              <Reveal>
                <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                    At a glance
                  </p>
                  <dl className="mt-4 divide-y divide-border/60">
                    {quickFacts.map((fact) => (
                      <div key={fact.label} className="py-3 first:pt-0 last:pb-0">
                        <dt className="text-[11.5px] font-medium uppercase tracking-wide text-subtle">
                          {fact.label}
                        </dt>
                        <dd className="mt-1 text-sm leading-snug text-foreground">{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
                  <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                    <Languages aria-hidden="true" className="size-3.5 text-accent-2" />
                    Languages
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {languages.map((language) => (
                      <li key={language.language} className="flex items-center justify-between gap-3 text-sm">
                        <span className="font-medium text-foreground">{language.language}</span>
                        <span className="text-right text-[13px] text-muted">{language.level}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 flex items-start gap-2 border-t border-border/60 pt-4 text-[13px] text-muted">
                    <MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-accent-2" />
                    {siteConfig.location} · {siteConfig.timezone}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="bg-panel-gradient relative overflow-hidden rounded-2xl border border-slate-800/80 p-6 text-slate-200">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-cyan-300">
                    Open to remote roles
                  </p>
                  <p className="mt-3 text-[15px] font-medium leading-relaxed text-slate-100">
                    Full-stack engineering roles where Laravel, Vue or TypeScript matter — and
                    teams that value growth toward cloud and data.
                  </p>
                  <div className="mt-5 flex flex-col gap-2.5">
                    <Link
                      href="/contact"
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-medium text-slate-950 transition-colors hover:bg-slate-200"
                    >
                      Get in touch
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                    <a
                      href={siteConfig.cv.href}
                      download={siteConfig.cv.fileName}
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 text-sm font-medium text-slate-100 transition-colors hover:bg-white/10"
                    >
                      <Download aria-hidden="true" className="size-4" />
                      Download CV
                    </a>
                  </div>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs text-slate-400 transition-colors hover:text-slate-200"
                  >
                    Or connect on LinkedIn
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
