import Link from "next/link";
import { ArrowRight, ExternalLink, Github, Lock } from "lucide-react";
import { ProjectVisual } from "@/components/projects/project-visual";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { getProjectCategoryLabel, projectKinds, type Project, type ProjectCategory } from "@/lib/projects";
import { cn } from "@/lib/utils";

const categoryBadgeVariant: Record<ProjectCategory, NonNullable<BadgeProps["variant"]>> = {
  software: "accent",
  cloud: "cyan",
  data: "success",
};

export function ProjectCard({
  project,
  className,
  priority = false,
  sizes,
}: {
  project: Project;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const href = `/projects/${project.slug}`;
  const kind = projectKinds[project.kind];

  return (
    <article
      className={cn(
        "group shadow-soft flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-[border-color,translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-border-strong",
        className,
      )}
    >
      <Link href={href} tabIndex={-1} aria-hidden="true" className="block focus-visible:outline-offset-4">
        <ProjectVisual project={project} priority={priority} sizes={sizes} />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={categoryBadgeVariant[project.category]}>
            {getProjectCategoryLabel(project.category)}
          </Badge>
          <Badge variant={kind.isLearning ? "warning" : "default"}>{project.status}</Badge>
          {project.year ? (
            <span className="ml-auto font-mono text-[11px] text-subtle">{project.year}</span>
          ) : null}
        </div>

        <h3 className="mt-4 text-xl font-semibold tracking-tight">
          <Link
            href={href}
            className="decoration-accent-2/60 underline-offset-4 transition-colors hover:text-accent-2 hover:underline"
          >
            {project.name}
          </Link>
        </h3>

        <div className="flex-1">
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{project.summary}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 5).map((item) => (
              <span
                key={item}
                className="inline-flex items-center rounded-md border border-border bg-surface-2/60 px-2 py-1 font-mono text-[11px] leading-none text-muted"
              >
                {item}
              </span>
            ))}
            {project.stack.length > 5 ? (
              <span className="inline-flex items-center px-1 font-mono text-[11px] leading-none text-subtle">
                +{project.stack.length - 5}
              </span>
            ) : null}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-4">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:text-accent-2"
          >
            View case study
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>

          <div className="flex items-center gap-0.5">
            {project.repositoryUrl ? (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} — GitHub repository (opens in a new tab)`}
                className="inline-flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
              >
                <Github aria-hidden="true" className="size-4" />
              </a>
            ) : (
              <span
                title="Repository not publicly available"
                className="inline-flex size-8 items-center justify-center rounded-lg text-subtle"
              >
                <Lock aria-hidden="true" className="size-3.5" />
                <span className="sr-only">Repository not publicly available</span>
              </span>
            )}
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} — live demo (opens in a new tab)`}
                className="inline-flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
              >
                <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
