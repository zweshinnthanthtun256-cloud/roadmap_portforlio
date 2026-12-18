import Image from "next/image";
import { BrainCircuit, Cloud, Database, Layers } from "lucide-react";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

const categoryVisuals = {
  software: { icon: Layers, command: "app" },
  cloud: { icon: Cloud, command: "infra" },
  data: { icon: Database, command: "pipeline" },
} as const;

const gridStyle = {
  backgroundImage:
    "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)",
  backgroundSize: "28px 28px",
};

type ProjectVisualProps = {
  project: Project;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/**
 * Project cover: real screenshot when available, otherwise a generated
 * engineering blueprint for learning builds and early-stage concepts.
 */
export function ProjectVisual({ project, className, priority = false, sizes }: ProjectVisualProps) {
  if (project.image) {
    return (
      <div className={cn("relative aspect-[16/9] overflow-hidden bg-slate-950", className)}>
        {/* Quiet loading shimmer underneath the screenshot while it lazy-loads. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-800/70 via-slate-900 to-slate-950"
        />
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          priority={priority}
          sizes={sizes ?? "(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"}
          className="relative size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5"
        />
      </div>
    );
  }

  const visual = categoryVisuals[project.category];
  const Icon = visual.icon;
  const isLearning = project.kind === "learning";

  return (
    <div
      className={cn(
        "bg-panel-gradient relative aspect-[16/9] overflow-hidden text-slate-200",
        className,
      )}
    >
      <div aria-hidden="true" className="absolute inset-0 opacity-70" style={gridStyle} />
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-16 size-52 rounded-full bg-cyan-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-20 -left-10 size-48 rounded-full bg-blue-500/15 blur-3xl"
      />

      <div className="relative flex h-full min-w-0 flex-col justify-between p-5">
        <div className="flex min-w-0 items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
          <span className="min-w-0 flex-1 truncate">
            zsth://{visual.command}/{project.slug}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-slate-300">
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 rounded-full",
                isLearning ? "animate-blink bg-amber-300" : "bg-cyan-300",
              )}
            />
            {isLearning ? "learning build" : "in development"}
          </span>
        </div>

        <div className="flex min-w-0 items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="flex size-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-cyan-300">
              {isLearning && project.category === "cloud" ? (
                <BrainCircuit aria-hidden="true" className="size-5" />
              ) : (
                <Icon aria-hidden="true" className="size-5" />
              )}
            </div>
            <p className="mt-3 truncate text-lg font-semibold tracking-tight text-white">
              {project.name}
            </p>
            <p className="mt-1 line-clamp-1 font-mono text-[11px] text-slate-400">
              {project.tagline}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
