import GithubSlugger from "github-slugger";

export const BLOG_CATEGORIES = [
  "Software Engineering",
  "Laravel",
  "AWS",
  "Cloud Engineering",
  "DevOps",
  "Python",
  "SQL",
  "Data Engineering",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  /** ISO date — YYYY-MM-DD */
  date: string;
  category: BlogCategory;
  tags: string[];
  featured: boolean;
  readingTime: number;
  wordCount: number;
};

export type Post = PostMeta & {
  content: string;
};

export type BlogFilter = {
  query?: string;
  category?: BlogCategory | "All";
};

export type Heading = {
  id: string;
  text: string;
  level: 2 | 3;
};

const WORDS_PER_MINUTE = 200;

/** Estimate reading time (minutes) from MDX content, ignoring code blocks and markdown syntax. */
export function calculateReadingTime(content: string): { minutes: number; words: number } {
  const withoutCodeBlocks = content.replace(/```[\s\S]*?```/g, " ");
  const plain = withoutCodeBlocks
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^[#>*\-+\d.\s|:]+/gm, " ")
    .replace(/[*_~]/g, " ");

  const words = plain.split(/\s+/).filter((token) => /[a-zA-Z0-9]/.test(token)).length;
  return { minutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)), words };
}

/** Filter posts by free-text query (title, description, category, tags) and category. */
export function filterPosts(posts: readonly PostMeta[], filter: BlogFilter = {}): PostMeta[] {
  const category = filter.category && filter.category !== "All" ? filter.category : null;
  const terms = (filter.query ?? "")
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return posts.filter((post) => {
    if (category && post.category !== category) return false;
    if (terms.length === 0) return true;

    const haystack = [post.title, post.description, post.category, ...post.tags].join(" ").toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}

/** Rank related posts by shared category and tags, then recency. */
export function getRelatedPosts<T extends PostMeta>(
  current: Pick<PostMeta, "slug" | "category" | "tags">,
  all: readonly T[],
  limit = 3,
): T[] {
  const currentTags = new Set(current.tags.map((tag) => tag.toLowerCase()));

  const ranked = all
    .filter((post) => post.slug !== current.slug)
    .map((post) => {
      const sharedTags = post.tags.filter((tag) => currentTags.has(tag.toLowerCase())).length;
      const score = (post.category === current.category ? 3 : 0) + sharedTags * 2;
      return { post, score };
    })
    .sort((a, b) => b.score - a.score || b.post.date.localeCompare(a.post.date));

  const related = ranked.filter((entry) => entry.score > 0).map((entry) => entry.post);
  const seen = new Set(related.map((post) => post.slug));

  for (const entry of ranked) {
    if (related.length >= limit) break;
    if (!seen.has(entry.post.slug)) {
      related.push(entry.post);
      seen.add(entry.post.slug);
    }
  }

  return related.slice(0, limit);
}

/** Extract h2/h3 headings from MDX for the table of contents (ignores code fences). */
export function extractHeadings(content: string): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  let inCodeFence = false;

  for (const line of content.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;

    const hashes = match[1];
    const rawText = match[2];
    if (!hashes || !rawText) continue;

    const text = rawText
      .replace(/`([^`]*)`/g, "$1")
      .replace(/\*\*([^*]*)\*\*/g, "$1")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .trim();

    headings.push({
      id: slugger.slug(text),
      text,
      level: hashes.length === 2 ? 2 : 3,
    });
  }

  return headings;
}

/** Pick the featured post, or the most recent one when none is flagged. */
export function getFeaturedPost(posts: readonly PostMeta[]): PostMeta | undefined {
  return posts.find((post) => post.featured) ?? posts[0];
}
