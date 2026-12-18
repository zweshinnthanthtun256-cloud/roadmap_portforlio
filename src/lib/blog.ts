import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import { z } from "zod";
import {
  BLOG_CATEGORIES,
  calculateReadingTime,
  type Post,
  type PostMeta,
} from "@/lib/blog-utils";

const BLOG_DIRECTORY = path.join(process.cwd(), "src", "content", "blog");

const frontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date must be YYYY-MM-DD"),
  category: z.enum(BLOG_CATEGORIES),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
});

function readPostFile(fileName: string): Post | null {
  const slug = fileName.replace(/\.mdx$/, "");
  if (!/^[a-z0-9-]+$/.test(slug)) return null;

  const filePath = path.join(BLOG_DIRECTORY, fileName);
  const source = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(source);

  const parsed = frontmatterSchema.safeParse(data);
  if (!parsed.success) {
    console.warn(`[blog] Skipping "${fileName}" — invalid frontmatter:`, parsed.error.issues);
    return null;
  }

  const { minutes, words } = calculateReadingTime(content);

  return {
    slug,
    title: parsed.data.title,
    description: parsed.data.description,
    date: parsed.data.date,
    category: parsed.data.category,
    tags: parsed.data.tags,
    featured: parsed.data.featured,
    readingTime: minutes,
    wordCount: words,
    content,
  };
}

/** All published posts, newest first. Cached per request. */
export const getAllPosts = cache((): Post[] => {
  if (!fs.existsSync(BLOG_DIRECTORY)) return [];

  return fs
    .readdirSync(BLOG_DIRECTORY)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map(readPostFile)
    .filter((post): post is Post => post !== null)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
});

/** Posts without their MDX body — safe to pass into client components. */
export const getAllPostMeta = cache((): PostMeta[] =>
  getAllPosts().map((post): PostMeta => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    category: post.category,
    tags: post.tags,
    featured: post.featured,
    readingTime: post.readingTime,
    wordCount: post.wordCount,
  })),
);

export const getPostBySlug = cache((slug: string): Post | null => {
  return getAllPosts().find((post) => post.slug === slug) ?? null;
});
