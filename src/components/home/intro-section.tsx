import Link from "next/link";
import { ArrowRight, CloudCog, Code2, DatabaseZap } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge, type BadgeProps } from "@/components/ui/badge";

const pillars: readonly {
  index: string;
  icon: typeof Code2;
  title: string;
  status: string;
  statusVariant: NonNullable<BadgeProps["variant"]>;
  description: string;
  points: readonly string[];
}[] = [
  {
    index: "01",
    icon: Code2,
    title: "Software Engineering",
    status: "Professional experience",
    statusVariant: "success",
    description:
      "At AYA Bank I build and maintain production Laravel applications — backend APIs, database logic, enterprise workflows and the interfaces around them.",
    points: ["Laravel & PHP", "Vue.js interfaces", "REST APIs", "MySQL"],
  },
  {
    index: "02",
    icon: CloudCog,
    title: "Cloud Engineering",
    status: "Building on a Linux foundation",
    statusVariant: "cyan",
    description:
      "Linux deployment and GitLab CI/CD are already part of my working week. I'm now adding AWS, Docker and Terraform to design and ship infrastructure deliberately.",
    points: ["Linux operations", "GitLab CI/CD", "AWS (learning)", "Docker & Terraform (learning)"],
  },
  {
    index: "03",
    icon: DatabaseZap,
    title: "Data Engineering",
    status: "Structured learning path",
    statusVariant: "warning",
    description:
      "A deliberate study path toward AWS cloud data engineering: Python and SQL foundations first, then Spark, Glue, Athena, Redshift and Airflow.",
    points: ["Python & SQL (learning)", "Spark / PySpark", "AWS Glue & Athena", "Airflow orchestration"],
  },
];

export function IntroSection() {
  return (
    <Section id="profile">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading
            index="01"
            eyebrow="Profile"
            title="Software that runs in production. A roadmap pointed at the cloud."
            description="I'm Zwe Shin Thant Htun — a full-stack developer in Yangon who enjoys the unglamorous parts of engineering: reliable workflows, clean data and deployments that don't surprise anyone."
          />

          <Reveal delay={0.1}>
            <div className="mt-8 rounded-xl border border-border bg-surface/70 p-5 sm:p-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                The short version
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-foreground">
                In a few years I want to be a cloud data engineer who still understands the
                application layer — someone who can ship the service, provision the
                infrastructure and move the data it depends on.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Career direction: 2027 cloud foundation → 2028 cloud + data engineering
                foundation → 2029 professional cloud data engineer.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:text-accent-2"
              >
                More about my background
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/journey"
                className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                See the engineering journey
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-4 lg:col-span-7">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.index} delay={index * 0.08}>
                <article className="shadow-soft rounded-xl border border-border bg-surface p-5 transition-colors duration-300 hover:border-border-strong sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent-2">
                        <Icon aria-hidden="true" className="size-[18px]" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                          Pillar {pillar.index}
                        </p>
                        <h3 className="text-lg font-semibold tracking-tight">{pillar.title}</h3>
                      </div>
                    </div>
                    <Badge variant={pillar.statusVariant}>{pillar.status}</Badge>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted">{pillar.description}</p>

                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-foreground/85">
                    {pillar.points.map((point) => (
                      <li key={point} className="inline-flex items-center gap-2">
                        <span aria-hidden="true" className="size-1 rounded-full bg-accent-2" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
