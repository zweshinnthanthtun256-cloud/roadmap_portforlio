import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  FileText,
  Github,
  Info,
  Layers,
  Lightbulb,
  Lock,
  ShieldAlert,
  Timer,
  Wrench,
} from "lucide-react";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { ProjectVisual } from "@/components/projects/project-visual";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { TechTag } from "@/components/shared/tech-tag";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import {
  getAdjacentProjects,
  getProjectBySlug,
  getProjectCategoryLabel,
  projectKinds,
  projects,
  type ProjectCategory,
} from "@/lib/projects";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

const categoryBadgeVariant: Record<ProjectCategory, NonNullable<BadgeProps["variant"]>> = {
  software: "accent",
  cloud: "cyan",
  data: "success",
};

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return createMetadata({
    title: project.name,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

function DetailSection({
  index,
  title,
  icon: Icon,
  children,
}: {
  index: string;
  title: string;
  icon: typeof Info;
  children: ReactNode;
}) {
  return (
    <section>
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent-2">
          <Icon aria-hidden="true" className="size-4" />
        </span>
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
            Section {index}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        </div>
      </div>
      <div className="mt-4 text-[15.5px] leading-relaxed text-muted">{children}</div>
    </section>
  );
}

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <CheckCircle2 aria-hidden="true" className="mt-[3px] size-4 shrink-0 text-accent-2" />
          <span className="text-[15px] leading-relaxed text-foreground/88">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Native <details> disclosure for the long-form case-study notes.
 * Keeps the full text in the HTML for search engines and readers who want depth,
 * while letting a scanning recruiter skip straight past it.
 */
function ExpandableSection({
  title,
  hint,
  icon: Icon,
  children,
}: {
  title: string;
  hint: string;
  icon: typeof Info;
  children: ReactNode;
}) {
  return (
    <details className="group shadow-soft rounded-2xl border border-border bg-surface transition-colors open:border-border-strong">
      <summary className="flex cursor-pointer list-none items-center gap-4 rounded-2xl px-5 py-4 transition-colors hover:bg-surface-2/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-6 [&::-webkit-details-marker]:hidden">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent-2">
          <Icon aria-hidden="true" className="size-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-base font-semibold tracking-tight text-foreground">
            {title}
          </span>
          <span className="mt-0.5 block text-[13px] leading-snug text-muted">{hint}</span>
        </span>
        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-muted transition-colors group-open:border-border-strong group-open:text-foreground">
          <ChevronDown
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-open:rotate-180"
          />
        </span>
      </summary>
      <div className="border-t border-border/70 px-5 py-5 text-[15px] leading-relaxed text-muted sm:px-6 sm:py-6">
        {children}
      </div>
    </details>
  );
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(slug, projects);
  const kind = projectKinds[project.kind];
  const quickTakeItems = [
    { label: "The problem", icon: ShieldAlert, text: project.quickTake.problem },
    { label: "My approach", icon: Lightbulb, text: project.quickTake.approach },
    { label: "The outcome", icon: CheckCircle2, text: project.quickTake.outcome },
  ] as const;

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border/70">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-grid mask-fade-b absolute inset-0 opacity-70" />
          <div className="absolute -top-48 right-[-8%] size-[440px] rounded-full bg-accent/12 blur-3xl" />
          <div className="absolute -top-24 left-[8%] size-[300px] rounded-full bg-accent-2/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-6 pb-14 pt-10 sm:pt-12 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[11.5px] text-subtle">
              <li>
                <Link href="/" className="transition-colors hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li>
                <Link href="/projects" className="transition-colors hover:text-foreground">
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="text-muted">
                {project.name}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={categoryBadgeVariant[project.category]}>
                  {getProjectCategoryLabel(project.category)}
                </Badge>
                <Badge variant={kind.isLearning ? "warning" : "default"}>{project.status}</Badge>
                {project.year ? <Badge variant="outline">{project.year}</Badge> : null}
              </div>

              <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.3rem]">
                {project.name}
              </h1>
              <p className="mt-4 text-lg font-medium leading-snug text-foreground/90">
                {project.tagline}
              </p>
              <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-muted">
                {project.summary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.repositoryUrl ? (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brand-gradient inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-medium text-white shadow-[0_12px_32px_-14px_rgba(37,99,235,0.85)] transition-[filter] hover:brightness-110"
                  >
                    <Github aria-hidden="true" className="size-4" />
                    View source on GitHub
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                ) : (
                  <span className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm text-muted">
                    <Lock aria-hidden="true" className="size-4" />
                    Repository not public
                  </span>
                )}
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-2"
                  >
                    <ExternalLink aria-hidden="true" className="size-4" />
                    Live demo
                  </a>
                ) : null}
              </div>
              {!project.demoUrl && project.repositoryUrl ? (
                <p className="mt-3 text-xs text-subtle">
                  No hosted demo is currently available — the repository includes setup
                  instructions.
                </p>
              ) : null}
            </div>

            <div className="lg:col-span-5">
              <div className="shadow-soft group overflow-hidden rounded-2xl border border-border bg-surface">
                <ProjectVisual
                  project={project}
                  priority
                  sizes="(min-width: 1024px) 480px, 100vw"
                />
              </div>
            </div>
          </div>

          {/* The 30-second read: the whole project in three lines, before any long-form text. */}
          <div className="shadow-soft mt-12 rounded-2xl border border-border bg-surface p-6 sm:p-7">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <h2 className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
                <Timer aria-hidden="true" className="size-4 text-accent-2" />
                The 30-second read
              </h2>
              <p className="text-[13px] text-muted">The whole project in three lines.</p>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-0">
              {quickTakeItems.map((item, index) => (
                <div
                  key={item.label}
                  className={cn(
                    "min-w-0 border-t border-border/70 pt-4 md:border-t-0 md:pt-0",
                    index > 0 && "md:border-l md:border-border/70 md:pl-6",
                    index < quickTakeItems.length - 1 && "md:pr-6",
                  )}
                >
                  <dt className="flex items-center gap-2 text-[13px] font-semibold text-foreground">
                    <item.icon aria-hidden="true" className="size-4 shrink-0 text-accent-2" />
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border/70 pt-5">
              <span className="mr-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">
                Stack
              </span>
              {project.stack.map((item) => (
                <TechTag key={item} className="px-2.5 py-1 text-[11.5px]">
                  {item}
                </TechTag>
              ))}
            </div>

            {kind.isLearning ? (
              <p className="mt-4 rounded-xl border border-warning/25 bg-warning/[0.06] px-4 py-3 text-[13px] leading-relaxed text-muted">
                <span className="font-medium text-foreground">Learning build:</span> these
                technologies are being practised as part of a structured learning path, not
                claimed as production expertise.
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 space-y-12 lg:col-span-8">
            <Reveal>
              <DetailSection index="01" title="Architecture overview" icon={Layers}>
                <ArchitectureDiagram architecture={project.architecture} />
              </DetailSection>
            </Reveal>

            <Reveal>
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent-2">
                    <BookOpen aria-hidden="true" className="size-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                      Section 02
                    </p>
                    <h2 className="text-2xl font-semibold tracking-tight">The longer version</h2>
                  </div>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">
                  The three lines above are the summary. Open a section below only when you want
                  the detail — everything is here when you need it.
                </p>

                <div className="mt-6 space-y-3.5">
                  <ExpandableSection
                    title="Problem & solution"
                    hint="The full context and how I approached it"
                    icon={FileText}
                  >
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                          The problem
                        </h3>
                        <p className="mt-2">{project.problem}</p>
                      </div>
                      <div>
                        <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                          How I approached it
                        </h3>
                        <p className="mt-2">{project.solution}</p>
                      </div>
                      <div>
                        <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                          Background
                        </h3>
                        <p className="mt-2">{project.description}</p>
                      </div>
                    </div>
                  </ExpandableSection>

                  <ExpandableSection
                    title="What I built"
                    hint="The main pieces, feature by feature"
                    icon={Wrench}
                  >
                    <CheckList items={project.implementation} />
                  </ExpandableSection>

                  <ExpandableSection
                    title="Challenges & trade-offs"
                    hint="The decisions that were hard to get right"
                    icon={ShieldAlert}
                  >
                    <ul className="space-y-3">
                      {project.challenges.map((challenge) => (
                        <li key={challenge} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[10px] size-1.5 shrink-0 rounded-full bg-warning"
                          />
                          <span className="text-[15px] leading-relaxed text-foreground/88">
                            {challenge}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </ExpandableSection>

                  <ExpandableSection
                    title="Results & the honest note"
                    hint="What exists today — and what I don't claim"
                    icon={CheckCircle2}
                  >
                    <CheckList items={project.results} />
                    <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-border bg-surface-2/40 px-4 py-3.5 text-[13px] leading-relaxed text-muted">
                      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-2" />
                      <p>
                        <span className="font-medium text-foreground">Honest note:</span>{" "}
                        {project.resultsNote}
                      </p>
                    </div>
                  </ExpandableSection>
                </div>
              </div>
            </Reveal>
          </div>

          <aside className="min-w-0 lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-24">
              <Reveal>
                <div className="shadow-soft rounded-2xl border border-border bg-surface p-6">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                    Project facts
                  </p>
                  <dl className="mt-4 divide-y divide-border/60 text-sm">
                    <div className="flex items-center justify-between gap-3 pb-3">
                      <dt className="text-muted">Category</dt>
                      <dd className="font-medium text-foreground">
                        {getProjectCategoryLabel(project.category)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 py-3">
                      <dt className="text-muted">Type</dt>
                      <dd className="font-medium text-foreground">{kind.label}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 py-3">
                      <dt className="text-muted">Status</dt>
                      <dd className="text-right font-medium text-foreground">{project.status}</dd>
                    </div>
                    {project.year ? (
                      <div className="flex items-center justify-between gap-3 py-3">
                        <dt className="text-muted">Year</dt>
                        <dd className="font-medium text-foreground">{project.year}</dd>
                      </div>
                    ) : null}
                    <div className="pt-3">
                      <dt className="text-muted">Links</dt>
                      <dd className="mt-2.5 space-y-2">
                        {project.repositoryUrl ? (
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-2"
                          >
                            <Github aria-hidden="true" className="size-4" />
                            GitHub repository
                            <ArrowUpRight aria-hidden="true" className="size-3.5" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-2 text-sm text-muted">
                            <Lock aria-hidden="true" className="size-4" />
                            Repository not public
                          </span>
                        )}
                        {project.demoUrl ? (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-2"
                          >
                            <ExternalLink aria-hidden="true" className="size-4" />
                            Live demo
                            <ArrowUpRight aria-hidden="true" className="size-3.5" />
                          </a>
                        ) : null}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-4 border-t border-border/60 pt-4 text-xs leading-relaxed text-subtle">
                    {project.linksNote}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="bg-panel-gradient relative overflow-hidden rounded-2xl border border-slate-800/80 p-6 text-slate-200">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-cyan-300">
                    Discuss this project
                  </p>
                  <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-slate-100">
                    Happy to walk through architecture decisions, trade-offs or the code in more
                    detail.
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
                      href={siteConfig.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 text-sm font-medium text-slate-100 transition-colors hover:bg-white/10"
                    >
                      <Github aria-hidden="true" className="size-4" />
                      More on GitHub
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>

        {(previous ?? next) ? (
          <nav aria-label="More projects" className="mt-16 grid gap-4 border-t border-border/70 pt-8 sm:grid-cols-2">
            {previous ? (
              <Link
                href={`/projects/${previous.slug}`}
                className="group shadow-soft flex flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">
                  <ArrowLeft aria-hidden="true" className="size-3.5" />
                  Previous project
                </span>
                <span className="mt-2 text-base font-semibold tracking-tight transition-colors group-hover:text-accent-2">
                  {previous.name}
                </span>
                <span className="mt-1 text-[13px] text-muted">{previous.tagline}</span>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}
            {next ? (
              <Link
                href={`/projects/${next.slug}`}
                className="group shadow-soft flex flex-col rounded-xl border border-border bg-surface p-5 text-right transition-colors hover:border-border-strong sm:items-end"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">
                  Next project
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </span>
                <span className="mt-2 text-base font-semibold tracking-tight transition-colors group-hover:text-accent-2">
                  {next.name}
                </span>
                <span className="mt-1 text-[13px] text-muted">{next.tagline}</span>
              </Link>
            ) : null}
          </nav>
        ) : null}
      </Section>
    </>
  );
}
