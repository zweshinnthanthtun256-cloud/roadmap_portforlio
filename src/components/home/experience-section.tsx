import Link from "next/link";
import { ArrowRight, Building2, CalendarDays, MapPin } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { TechTag } from "@/components/shared/tech-tag";
import { experience } from "@/lib/experience";

export function ExperienceSection() {
  const role = experience[0];
  if (!role) return null;

  return (
    <Section id="experience">
      <SectionHeading
        index="03"
        eyebrow="Experience"
        title="Production experience at AYA Bank."
        description="Building and maintaining enterprise applications where reliability, data integrity and security are part of the job every day."
        action={
          <Link
            href="/experience"
            className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:text-accent-2"
          >
            Full experience
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        }
      />

      <Reveal className="mt-10">
        <div className="shadow-soft overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="grid lg:grid-cols-12">
            <div className="border-b border-border bg-surface-2/40 p-6 sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-r">
              <div className="flex items-center gap-3">
                <span className="bg-brand-gradient flex size-12 shrink-0 items-center justify-center rounded-xl text-sm font-semibold tracking-wide text-white">
                  AYA
                </span>
                <div>
                  <p className="text-lg font-semibold tracking-tight">{role.company}</p>
                  <p className="text-sm text-muted">{role.role}</p>
                </div>
              </div>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex items-center gap-2.5">
                  <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-accent-2" />
                  <dt className="sr-only">Period</dt>
                  <dd className="text-foreground/90">{role.period}</dd>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin aria-hidden="true" className="size-4 shrink-0 text-accent-2" />
                  <dt className="sr-only">Location</dt>
                  <dd className="text-foreground/90">{role.location}</dd>
                </div>
                <div className="flex items-center gap-2.5">
                  <Building2 aria-hidden="true" className="size-4 shrink-0 text-accent-2" />
                  <dt className="sr-only">Employment type</dt>
                  <dd className="text-foreground/90">{role.employmentType}</dd>
                </div>
              </dl>

              <p className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">
                Core stack
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {role.stack.map((item) => (
                  <TechTag key={item}>{item}</TechTag>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:col-span-8">
              <p className="text-[15.5px] leading-relaxed text-foreground/90">{role.summary}</p>

              <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {role.responsibilities.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent-2"
                    />
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.title}</p>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5">
                <p className="text-xs text-subtle">
                  Details are general — no confidential information is shared.
                </p>
                <Link
                  href="/experience"
                  className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:text-accent-2"
                >
                  Read the full experience
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
