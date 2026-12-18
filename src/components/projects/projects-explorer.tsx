"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SearchX } from "lucide-react";
import { ProjectCard } from "@/components/projects/project-card";
import {
  countProjectsByCategory,
  filterProjects,
  projectCategories,
  type Project,
  type ProjectFilter,
} from "@/lib/projects";
import { cn } from "@/lib/utils";

const filters: readonly { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All projects" },
  ...projectCategories.map((category) => ({ id: category.id, label: category.label })),
];

export function ProjectsExplorer({ projects }: { projects: readonly Project[] }) {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const prefersReducedMotion = useReducedMotion();

  const counts = useMemo(() => countProjectsByCategory(projects), [projects]);
  const visible = useMemo(() => filterProjects(projects, filter), [projects, filter]);

  const activeDescription =
    filter === "all"
      ? "Every project in one view: production-style software, private work and clearly-labelled cloud and data learning builds."
      : (projectCategories.find((category) => category.id === filter)?.description ?? "");

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-border/70 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={active}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none",
                    active ? "bg-background/15 text-background" : "bg-surface-2 text-subtle",
                  )}
                >
                  {counts[item.id]}
                </span>
              </button>
            );
          })}
        </div>

        <p role="status" aria-live="polite" className="font-mono text-xs text-subtle">
          Showing {visible.length} of {projects.length} projects
        </p>
      </div>

      <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">{activeDescription}</p>

      {visible.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-strong bg-surface/50 px-6 py-16 text-center">
          <span className="flex size-12 items-center justify-center rounded-xl border border-border bg-surface text-muted">
            <SearchX aria-hidden="true" className="size-5" />
          </span>
          <h2 className="mt-4 text-lg font-semibold tracking-tight">No projects in this category yet</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            New cloud and data engineering builds will appear here as they are completed and
            documented. In the meantime, explore the software case studies.
          </p>
          <button
            type="button"
            onClick={() => setFilter("all")}
            className="mt-5 inline-flex h-10 items-center rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/88"
          >
            Show all projects
          </button>
        </div>
      ) : prefersReducedMotion ? (
        <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((project) => (
            <li key={project.slug} className="h-full min-w-0">
              <ProjectCard project={project} sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" />
            </li>
          ))}
        </ul>
      ) : (
        <motion.ul layout className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.97, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="h-full min-w-0"
              >
                <ProjectCard project={project} sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}
