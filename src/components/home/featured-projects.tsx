import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { getFeaturedProjects } from "@/lib/projects";

export function FeaturedProjects() {
  const featured = getFeaturedProjects();

  return (
    <Section id="projects">
      <SectionHeading
        index="04"
        eyebrow="Selected work"
        title="Projects built to be examined."
        description="Production-style applications with public source code and full case studies — problem, architecture, implementation and honest results."
        action={
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:text-accent-2"
          >
            All projects
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        }
      />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.07} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-subtle">
        <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
        Learning builds, private projects and early-stage concepts are labelled clearly. Case
        studies never include invented metrics or customer results.
      </p>
    </Section>
  );
}
