import Link from "next/link";
import { ArrowRight, Cloud, Code2, Database, DatabaseZap } from "lucide-react";
import { LevelBadge } from "@/components/shared/level-badge";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { skillCategories, skillLevels, type SkillCategoryId } from "@/lib/skills";
import { cn } from "@/lib/utils";

const categoryIcons: Record<SkillCategoryId, typeof Code2> = {
  software: Code2,
  database: Database,
  cloud: Cloud,
  data: DatabaseZap,
};

const categoryTones: Record<SkillCategoryId, string> = {
  software: "border-accent/25 bg-accent/10 text-accent",
  database: "border-accent-2/25 bg-accent-2/10 text-accent-2",
  cloud: "border-accent/25 bg-accent/10 text-accent",
  data: "border-success/25 bg-success/10 text-success",
};

export function ExpertiseSection() {
  const totalSkills = skillCategories.reduce((sum, category) => sum + category.skills.length, 0);

  return (
    <Section id="expertise">
      <SectionHeading
        index="02"
        eyebrow="Technology"
        title="Technology expertise, stated honestly."
        description="Every skill is labelled by its real level — professional experience, practicing, or currently learning. No percentages, no inflated claims."
        action={
          <Link
            href="/skills"
            className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:text-accent-2"
          >
            Full skills matrix
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        }
      />

      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-subtle">
        <span className="font-mono uppercase tracking-[0.16em]">Legend</span>
        {(Object.keys(skillLevels) as (keyof typeof skillLevels)[]).map((level) => (
          <LevelBadge key={level} level={level} />
        ))}
        <span className="ml-auto hidden font-mono sm:inline">
          {skillCategories.length} categories · {totalSkills} skills
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {skillCategories.map((category, index) => {
          const Icon = categoryIcons[category.id];
          return (
            <Reveal key={category.id} delay={index * 0.06} className="h-full">
              <article className="shadow-soft flex h-full flex-col rounded-xl border border-border bg-surface p-5 transition-colors duration-300 hover:border-border-strong">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-lg border",
                      categoryTones[category.id],
                    )}
                  >
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <h3 className="text-[15px] font-semibold tracking-tight">{category.title}</h3>
                </div>

                <p className="mt-3 text-[13px] leading-relaxed text-muted">{category.description}</p>

                <ul className="mt-4 divide-y divide-border/60 border-t border-border/60">
                  {category.skills.map((skill) => (
                    <li key={skill.name} className="flex items-center justify-between gap-2 py-2">
                      <span className="text-[13.5px] font-medium text-foreground/90">
                        {skill.name}
                      </span>
                      <LevelBadge level={skill.level} short />
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
