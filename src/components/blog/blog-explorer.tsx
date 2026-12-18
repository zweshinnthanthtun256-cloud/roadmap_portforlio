"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock, Search, SearchX, X } from "lucide-react";
import { ArticleCard } from "@/components/blog/article-card";
import { Input } from "@/components/ui/input";
import {
  BLOG_CATEGORIES,
  filterPosts,
  type BlogCategory,
  type PostMeta,
} from "@/lib/blog-utils";
import { cn, formatDate } from "@/lib/utils";

type CategoryFilter = BlogCategory | "All";

const gridStyle = {
  backgroundImage:
    "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)",
  backgroundSize: "32px 32px",
};

/**
 * Client-side blog explorer: free-text search across titles, descriptions,
 * categories and tags, plus category pills. Filtering is pure and shared
 * with the unit tests in `src/lib/blog-utils.ts`.
 */
export function BlogExplorer({ posts }: { posts: readonly PostMeta[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All");
  const deferredQuery = useDeferredValue(query);

  const categoryCounts = useMemo(() => {
    const counts = new Map<CategoryFilter, number>([["All", posts.length]]);
    for (const item of BLOG_CATEGORIES) {
      counts.set(
        item,
        posts.filter((post) => post.category === item).length,
      );
    }
    return counts;
  }, [posts]);

  const visible = useMemo(
    () => filterPosts(posts, { query: deferredQuery, category }),
    [posts, deferredQuery, category],
  );

  const isUnfiltered = category === "All" && deferredQuery.trim() === "";
  const featured = isUnfiltered ? posts.find((post) => post.featured) ?? posts[0] : undefined;
  const listPosts = featured ? visible.filter((post) => post.slug !== featured.slug) : visible;

  const hasFilters = category !== "All" || query.trim() !== "";

  function resetFilters() {
    setQuery("");
    setCategory("All");
  }

  return (
    <div>
      {/* Search + category controls */}
      <div className="flex flex-col gap-5 border-b border-border/70 pb-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-subtle"
            />
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <Input
              id="blog-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles, topics or tags…"
              autoComplete="off"
              spellCheck={false}
              className="h-11 pl-10 pr-10 [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-subtle transition-colors hover:bg-surface-2 hover:text-foreground"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            ) : null}
          </div>

          <p role="status" aria-live="polite" className="font-mono text-xs text-subtle">
            {hasFilters
              ? `${visible.length} of ${posts.length} ${posts.length === 1 ? "article" : "articles"}`
              : `${posts.length} ${posts.length === 1 ? "article" : "articles"} · ${BLOG_CATEGORIES.length} topics`}
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter articles by category"
          className="flex flex-wrap gap-2"
        >
          {(["All", ...BLOG_CATEGORIES] as CategoryFilter[]).map((item) => {
            const active = category === item;
            const count = categoryCounts.get(item) ?? 0;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={active}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground",
                )}
              >
                {item}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none",
                    active ? "bg-background/15 text-background" : "bg-surface-2 text-subtle",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured article */}
      {featured ? (
        <article className="group relative mt-10 overflow-hidden rounded-2xl border border-slate-800/80 text-slate-200 shadow-[0_30px_70px_-40px_rgba(2,8,23,0.9)]">
          <div aria-hidden="true" className="bg-panel-gradient absolute inset-0" />
          <div aria-hidden="true" className="absolute inset-0 opacity-60" style={gridStyle} />
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-20 size-64 rounded-full bg-cyan-400/10 blur-3xl"
          />
          <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-2.5 py-1 text-cyan-300">
                  Featured article
                </span>
                <span className="text-slate-400">{featured.category}</span>
              </div>
              <h2 className="mt-5 max-w-2xl text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl lg:text-[2.1rem]">
                <Link
                  href={`/blog/${featured.slug}`}
                  className="transition-colors after:absolute after:inset-0 after:rounded-2xl group-hover:text-cyan-200"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-400">
                {featured.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
                <time dateTime={featured.date}>{formatDate(featured.date, "long")}</time>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock aria-hidden="true" className="size-3.5" />
                  {featured.readingTime} min read
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-white/[0.035] p-5 backdrop-blur-sm">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                In this article
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {featured.tags.slice(0, 5).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[11px] leading-none text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300">
                Read the article
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </div>
        </article>
      ) : null}

      {/* Articles */}
      {visible.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-strong bg-surface/50 px-6 py-16 text-center">
          <span className="flex size-12 items-center justify-center rounded-xl border border-border bg-surface text-muted">
            <SearchX aria-hidden="true" className="size-5" />
          </span>
          <h2 className="mt-4 text-lg font-semibold tracking-tight">No articles match yet</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            {query.trim()
              ? `Nothing matched “${query.trim()}”${category !== "All" ? ` in ${category}` : ""}. Try a broader term like Laravel, AWS, SQL or pipelines.`
              : "New articles are published as the journey progresses. Try another topic in the meantime."}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex h-10 items-center rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/88"
          >
            Clear filters
          </button>
        </div>
      ) : listPosts.length > 0 ? (
        <div className={cn("mt-10", featured ? "" : "mt-8")}>
          {featured ? (
            <div className="mb-6 flex items-center gap-3">
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
                All articles
              </h2>
              <span aria-hidden="true" className="h-px flex-1 bg-border" />
            </div>
          ) : null}
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {listPosts.map((post) => (
              <li key={post.slug} className="h-full">
                <ArticleCard post={post} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
