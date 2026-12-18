import { BookOpen, GraduationCap, PenLine } from "lucide-react";
import { BlogExplorer } from "@/components/blog/blog-explorer";
import { PageHero } from "@/components/shared/page-hero";
import { Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { getAllPostMeta } from "@/lib/blog";
import { BLOG_CATEGORIES } from "@/lib/blog-utils";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Blog",
  description:
    "Technical articles by Zwe Shin Thant Htun — production Laravel engineering, SQL, DevOps, and learning notes from the AWS cloud and data engineering path.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPostMeta();

  return (
    <>
      <PageHero
        eyebrow="Engineering Blog"
        title="Notes from production and from the learning path."
        description="Practical write-ups on Laravel, SQL and delivery pipelines, alongside honest learning notes from AWS, Python and data engineering. Each article makes clear whether it comes from professional work or active study."
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent">{posts.length} articles</Badge>
          <Badge variant="cyan">{BLOG_CATEGORIES.length} topics</Badge>
          <Badge variant="success">Production notes + learning notes</Badge>
        </div>
      </PageHero>

      <Section>
        <BlogExplorer posts={posts} />

        <div className="mt-16 grid gap-4 rounded-2xl border border-border bg-surface/70 p-6 sm:grid-cols-3 sm:p-7">
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-2">
              <PenLine aria-hidden="true" className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight">Written from practice</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">
                Articles about Laravel, SQL and CI/CD come from problems handled in real projects
                and production work.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-2">
              <GraduationCap aria-hidden="true" className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight">Learning labelled honestly</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">
                Cloud and data notes are clearly marked as learning-in-progress — no invented
                benchmarks or production claims.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-2">
              <BookOpen aria-hidden="true" className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight">No paywall, no filler</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">
                Every post is a self-contained technical note that explains the decision and the
                trade-off behind it.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
