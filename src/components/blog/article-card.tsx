import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { PostMeta } from "@/lib/blog-utils";
import { cn, formatDate } from "@/lib/utils";

export function ArticleCard({ post, className }: { post: PostMeta; className?: string }) {
  return (
    <article
      className={cn(
        "group shadow-soft relative flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-[border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-border-strong",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="accent">{post.category}</Badge>
        {post.featured ? <Badge variant="cyan">Featured</Badge> : null}
      </div>

      <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight">
        <Link
          href={`/blog/${post.slug}`}
          className="transition-colors after:absolute after:inset-0 after:rounded-xl hover:text-accent-2"
        >
          {post.title}
        </Link>
      </h3>

      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">{post.description}</p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-xs text-subtle">
        <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
          <time dateTime={post.date}>{formatDate(post.date, "short")}</time>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock aria-hidden="true" className="size-3.5" />
            {post.readingTime} min read
          </span>
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-2"
        />
      </div>
    </article>
  );
}
