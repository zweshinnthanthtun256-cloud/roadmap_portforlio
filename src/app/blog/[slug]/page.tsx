import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Clock,
  GraduationCap,
  Link2,
  PenLine,
} from "lucide-react";
import { ArticleCard } from "@/components/blog/article-card";
import { getMdxComponents } from "@/components/blog/mdx-components";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { getAllPostMeta, getPostBySlug } from "@/lib/blog";
import { extractHeadings, getRelatedPosts } from "@/lib/blog-utils";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { formatDate } from "@/lib/utils";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

/** Categories that represent learning notes rather than production practice. */
const learningCategories = new Set(["AWS", "Cloud Engineering", "Python", "Data Engineering"]);

export function generateStaticParams() {
  return getAllPostMeta().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article not found" };

  return createMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: `${post.date}T00:00:00.000Z`,
    tags: post.tags,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const headings = extractHeadings(post.content);
  const related = getRelatedPosts(post, getAllPostMeta(), 3);
  const isLearningNote = learningCategories.has(post.category);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "en",
    articleSection: post.category,
    keywords: post.tags.join(", "),
    wordCount: post.wordCount,
    timeRequired: `PT${post.readingTime}M`,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
      jobTitle: "Full-Stack Developer",
    },
    publisher: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/blog/${post.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Static, build-time object derived from local MDX frontmatter.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <section className="relative isolate overflow-hidden border-b border-border/70">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-grid mask-fade-b absolute inset-0 opacity-70" />
          <div className="absolute -top-48 right-[-8%] size-[440px] rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute -top-24 left-[8%] size-[300px] rounded-full bg-accent-2/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-6 pb-12 pt-10 sm:pt-12 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[11.5px] text-subtle">
              <li>
                <Link href="/" className="transition-colors hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-foreground">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="line-clamp-1 max-w-[16rem] text-muted sm:max-w-md">
                {post.title}
              </li>
            </ol>
          </nav>

          <div className="mt-8 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">{post.category}</Badge>
              {post.featured ? <Badge variant="cyan">Featured</Badge> : null}
              <Badge variant={isLearningNote ? "warning" : "success"}>
                {isLearningNote ? "Learning note" : "From practice"}
              </Badge>
            </div>

            <h1 className="mt-5 text-[2.1rem] font-semibold leading-[1.1] tracking-tight sm:text-[2.75rem] lg:text-[3rem]">
              {post.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-muted sm:text-[17.5px]">
              {post.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
              <span className="font-medium text-foreground">{siteConfig.name}</span>
              <span aria-hidden="true" className="text-border-strong">
                ·
              </span>
              <time dateTime={post.date} className="inline-flex items-center gap-1.5">
                {formatDate(post.date, "long")}
              </time>
              <span aria-hidden="true" className="text-border-strong">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="size-3.5" />
                {post.readingTime} min read
              </span>
            </div>
          </div>
        </div>
      </section>

      <Section className="py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <article className="min-w-0 lg:col-span-8">
            {/* Mobile table of contents */}
            {headings.length > 2 ? (
              <details className="group mb-8 rounded-xl border border-border bg-surface p-4 lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-foreground">
                  <span className="inline-flex items-center gap-2">
                    <Link2 aria-hidden="true" className="size-4 text-accent-2" />
                    Table of contents
                  </span>
                  <span className="font-mono text-[11px] text-subtle group-open:hidden">
                    {headings.length} sections
                  </span>
                </summary>
                <div className="mt-4 border-t border-border/70 pt-4">
                  <TableOfContents headings={headings} />
                </div>
              </details>
            ) : null}

            <div className="prose-zsth max-w-none [&>p:first-of-type]:text-[17.5px] [&>p:first-of-type]:text-foreground">
              <MDXRemote
                source={post.content}
                components={getMdxComponents()}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [
                      rehypeSlug,
                      [
                        rehypeAutolinkHeadings,
                        {
                          behavior: "append",
                          properties: {
                            className: ["heading-anchor"],
                            ariaLabel: "Permalink to this section",
                          },
                          content: { type: "text", value: "#" },
                        },
                      ],
                    ],
                  },
                }}
              />
            </div>

            {/* Tags */}
            {post.tags.length > 0 ? (
              <div className="mt-10 border-t border-border/70 pt-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                  Tagged
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-border bg-surface-2/60 px-2.5 py-1 font-mono text-[11.5px] leading-none text-muted"
                    >
                      #{tag}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Author box */}
            <div className="shadow-soft mt-10 flex flex-col gap-5 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="bg-brand-gradient flex size-12 shrink-0 items-center justify-center rounded-xl text-sm font-semibold text-white">
                  ZS
                </span>
                <div>
                  <p className="text-[15px] font-semibold tracking-tight">{siteConfig.name}</p>
                  <p className="mt-1 max-w-lg text-[13.5px] leading-relaxed text-muted">
                    Full-Stack Developer at AYA Bank in Yangon, building production Laravel
                    systems and working toward AWS cloud and data engineering.
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Link
                  href="/about"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 text-[13px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-2"
                >
                  About me
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-foreground px-3.5 text-[13px] font-medium text-background transition-colors hover:bg-foreground/88"
                >
                  Get in touch
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-md text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                Back to all articles
              </Link>
            </div>
          </article>

          {/* Desktop sidebar */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="space-y-6 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-border bg-surface p-5">
                <TableOfContents headings={headings} />
              </div>

              <div className="rounded-2xl border border-border bg-surface p-5">
                <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                  {isLearningNote ? (
                    <GraduationCap aria-hidden="true" className="size-3.5 text-warning" />
                  ) : (
                    <PenLine aria-hidden="true" className="size-3.5 text-accent-2" />
                  )}
                  {isLearningNote ? "Learning note" : "From practice"}
                </p>
                <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
                  {isLearningNote
                    ? "This article is part of my structured learning path toward AWS cloud and data engineering. It documents study and practice — not production experience or measured results."
                    : "This article is based on hands-on work with production-style projects and professional experience. Details are general and contain no confidential information."}
                </p>
              </div>

              <div className="bg-panel-gradient relative hidden overflow-hidden rounded-2xl border border-slate-800/80 p-5 text-slate-200 xl:block">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-cyan-300">
                  Follow the journey
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Cloud, AWS and data engineering builds are published on GitHub as they progress.
                </p>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                >
                  Visit GitHub
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Related articles */}
        {related.length > 0 ? (
          <section aria-labelledby="related-articles" className="mt-16 border-t border-border/70 pt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent-2">
                  Continue reading
                </p>
                <h2 id="related-articles" className="mt-2 text-2xl font-semibold tracking-tight">
                  Related articles
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:text-accent-2"
              >
                All articles
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug} className="h-full">
                  <ArticleCard post={item} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </Section>
    </>
  );
}
