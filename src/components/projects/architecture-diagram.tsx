import { ArrowDown, Network } from "lucide-react";
import type { ProjectArchitecture } from "@/lib/projects";

const gridStyle = {
  backgroundImage:
    "linear-gradient(to right, rgba(148,163,184,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.07) 1px, transparent 1px)",
  backgroundSize: "32px 32px",
};

/**
 * Layered architecture diagram rendered from project data.
 * Readable in both colour themes; the diagram panel is always dark.
 */
export function ArchitectureDiagram({ architecture }: { architecture: ProjectArchitecture }) {
  return (
    <figure className="shadow-soft overflow-hidden rounded-2xl border border-border bg-surface">
      <figcaption className="flex items-start gap-3 border-b border-border bg-surface-2/40 px-5 py-4">
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-2">
          <Network aria-hidden="true" className="size-4" />
        </span>
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
            Architecture overview
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{architecture.overview}</p>
        </div>
      </figcaption>

      <div className="bg-panel-gradient relative p-5 sm:p-6">
        <div aria-hidden="true" className="absolute inset-0 opacity-50" style={gridStyle} />
        <ol className="relative space-y-0">
          {architecture.layers.map((layer, index) => (
            <li key={layer.title}>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-slate-200 backdrop-blur-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">
                    Layer {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                    zsth / architecture
                  </p>
                </div>
                <h3 className="mt-2 text-[15px] font-medium tracking-tight text-white">
                  {layer.title}
                </h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-slate-400">
                  {layer.description}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {layer.components.map((component) => (
                    <li
                      key={component}
                      className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-1 font-mono text-[10.5px] leading-none text-slate-300"
                    >
                      {component}
                    </li>
                  ))}
                </ul>
              </div>

              {index < architecture.layers.length - 1 ? (
                <div className="flex justify-center py-1.5" aria-hidden="true">
                  <ArrowDown className="size-4 text-cyan-300/70" />
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
