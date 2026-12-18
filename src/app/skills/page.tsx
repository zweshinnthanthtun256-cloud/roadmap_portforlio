import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Cloud,
  Code2,
  Database,
  DatabaseZap,
  FlaskConical,
} from "lucide-react";
import { LevelBadge } from "@/components/shared/level-badge";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import {
  countSkillsByLevel,
  getSkillsByLevel,
  skillCategories,
  skillLevels,
  type SkillCategoryId,
  type SkillLevel,
} from "@/lib/skills";
import { createMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Skills",
  description:
    "Skills of Zwe Shin Thant Htun across software engineering, databases, cloud engineering and data engineering — labelled honestly as professional experience, practicing or currently learning.",
  path: "/skills",
});

const categoryIcons: Record<SkillCategoryId, typeof Code2> = {
  software: Code2,
  database: Database,
  cloud: Cloud,
  data: DatabaseZap,
};

const categoryTone: Record<SkillCategoryId, string> = {
  software: "border-accent/25 bg-accent/10 text-accent",
  database: "border-accent-2/25 bg-accent-2/10 text-accent-2",
  cloud: "border-accent/25 bg-accent/10 text-accent",
  data: "border-success/25 bg-success/10 text-success",
};

const levelIcons: Record<SkillLevel, typeof BadgeCheck> = {
  professional: BadgeCheck,
  practicing: FlaskConical,
  learning: BookOpen,
};

export default function SkillsPage() {
  const levels: SkillLevel[] = ["professional", "practicing", "learning"];

  return (
    <>
      <PageHero
        eyebrow="Skills"
        title="Capabilities, labelled by real level."
        description="No percentages, no self-awarded scores. Every skill is marked as Professional Experience, Practicing or Currently Learning — so you can judge fit honestly and quickly."
      >
        <div className="flex flex-wrap gap-2">
          <LevelBadge level="professional" />
          <LevelBadge level="practicing" />
          <LevelBadge level="learning" />
        </div>
      </PageHero>

      <Section>
        <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2">
          How to read this page
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {levels.map((level, index) => {
            const meta = skillLevels[level];
            const Icon = levelIcons[level];
            const skills = getSkillsByLevel(level);
            return (
              <Reveal key={level} delay={index * 0.06} className="h-full">
                <div className="shadow-soft flex h-full flex-col rounded-2xl border border-border bg-surface p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <LevelBadge level={level} />
                    <span className="font-mono text-xs text-subtle">
                      {skills.length} {skills.length === 1 ? "skill" : "skills"}
                    </span>
                  </div>
                  <div className="mt-4 flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent-2">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold tracking-tight">{meta.label}</h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
                        {meta.description}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 border-t border-border/60 pt-3 font-mono text-[11.5px] leading-relaxed text-subtle">
                    {skills.map((skill) => skill.name).join(" · ")}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <div className="space-y-14">
          {skillCategories.map((category) => {
            const Icon = categoryIcons[category.id];
            const professionalCount = countSkillsByLevel(category, "professional");
            const practicingCount = countSkillsByLevel(category, "practicing");
            const learningCount = countSkillsByLevel(category, "learning");
            const summary = [
              professionalCount > 0 ? `${professionalCount} professional` : null,
              practicingCount > 0 ? `${practicingCount} practicing` : null,
              learningCount > 0 ? `${learningCount} learning` : null,
            ]
              .filter(Boolean)
              .join(" · ");

            return (
              <section key={category.id} aria-labelledby={`skills-${category.id}`}>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span
                      className={cn(
                        "flex size-11 shrink-0 items-center justify-center rounded-xl border",
                        categoryTone[category.id],
                      )}
                    >
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <h2
                        id={`skills-${category.id}`}
                        className="text-2xl font-semibold tracking-tight sm:text-[1.7rem]"
                      >
                        {category.title}
                      </h2>
                      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                    {summary}
                  </p>
                </div>

                <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {category.skills.map((skill, index) => (
                    <li key={skill.name}>
                      <Reveal delay={Math.min(index * 0.04, 0.2)} className="h-full">
                        <article className="shadow-soft flex h-full flex-col rounded-xl border border-border bg-surface p-5 transition-colors duration-300 hover:border-border-strong">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-[16px] font-semibold tracking-tight">
                              {skill.name}
                            </h3>
                            <LevelBadge level={skill.level} short />
                          </div>
                          <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                            {skill.note}
                          </p>
                          <p className="mt-4 border-t border-border/60 pt-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-subtle">
                            {skillLevels[skill.level].label}
                          </p>
                        </article>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <div className="mt-16 grid gap-5 rounded-2xl border border-border bg-surface/70 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
              Also in my toolkit
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Git, Composer, npm, Redis and Microsoft SQL Server appear in my professional
              toolkit and coursework. My primary production stack remains PHP, Laravel, Vue.js and
              MySQL, and everything listed as learning above is being studied deliberately — not
              claimed as production expertise.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link
              href="/journey"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-2"
            >
              Learning roadmap
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/88"
            >
              See the work
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
