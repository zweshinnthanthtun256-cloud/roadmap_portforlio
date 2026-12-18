import { ArrowDown, Network } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { countProjectsByCategory, projects } from "@/lib/projects";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Projects",
  description:
    "Software, cloud and data engineering projects by Zwe Shin Thant Htun — case studies covering problem, architecture, implementation, challenges and honest results.",
  path: "/projects",
});

export default function ProjectsPage() {
  const counts = countProjectsByCategory(projects);

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Case studies, not screenshots."
        description="Full-stack applications, cloud learning builds and data pipeline labs — each documented with the problem, the architecture, what was implemented and an honest note on results."
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="default">{projects.length} projects</Badge>
          <Badge variant="accent">Software Engineering · {counts.software}</Badge>
          <Badge variant="cyan">Cloud Engineering · {counts.cloud}</Badge>
          <Badge variant="success">Data Engineering · {counts.data}</Badge>
        </div>
      </PageHero>

      <Section>
        <ProjectsExplorer projects={projects} />

        <div className="mt-14 grid gap-4 rounded-2xl border border-border bg-surface/70 p-6 sm:grid-cols-3 sm:p-7">
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-2">
              <Network aria-hidden="true" className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight">Architecture in every case study</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">
                Each project page includes a layered diagram of how the system fits together.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-2">
              <ArrowDown aria-hidden="true" className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight">Learning builds are labelled</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">
                Cloud and data labs are marked as learning builds — no invented metrics or
                production claims.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="bg-panel-gradient flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 text-cyan-300">
              <span className="font-mono text-[10px] font-semibold">{"</>"}</span>
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight">Source when it is public</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">
                Repository links are listed only where the code is publicly available. Private
                projects say so.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
