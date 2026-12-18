import { describe, expect, it } from "vitest";
import {
  BLOG_CATEGORIES,
  calculateReadingTime,
  extractHeadings,
  filterPosts,
  getFeaturedPost,
  getRelatedPosts,
  type PostMeta,
} from "@/lib/blog-utils";

function makePost(overrides: Partial<PostMeta> = {}): PostMeta {
  return {
    slug: "sample-post",
    title: "Sample Post",
    description: "A sample description for testing.",
    date: "2026-10-01",
    category: "Laravel",
    tags: ["laravel", "php"],
    featured: false,
    readingTime: 3,
    wordCount: 600,
    ...overrides,
  };
}

const posts: PostMeta[] = [
  makePost({
    slug: "laravel-api",
    title: "Designing a Laravel API",
    description: "Patterns for authoritative Laravel REST APIs.",
    date: "2026-11-26",
    category: "Laravel",
    tags: ["laravel", "api", "react"],
  }),
  makePost({
    slug: "aws-glue",
    title: "Planning an AWS Glue pipeline",
    description: "Learning notes on S3, Glue and Athena.",
    date: "2026-12-03",
    category: "AWS",
    tags: ["aws", "glue", "athena"],
    featured: true,
  }),
  makePost({
    slug: "stock-ledger",
    title: "Stock is a ledger, not a number",
    description: "Modelling inventory with transactions.",
    date: "2026-10-29",
    category: "SQL",
    tags: ["sql", "mysql", "laravel"],
  }),
  makePost({
    slug: "python-habits",
    title: "Python habits for data engineering",
    description: "Typed functions and pure transformations.",
    date: "2026-10-15",
    category: "Python",
    tags: ["python", "data-engineering"],
  }),
];

describe("calculateReadingTime", () => {
  it("returns at least one minute for very short content", () => {
    expect(calculateReadingTime("Hello world")).toEqual({ minutes: 1, words: 2 });
  });

  it("counts prose words and ignores fenced code blocks", () => {
    const words = Array.from({ length: 250 }, () => "word").join(" ");
    const codeBlock = "```php\n" + Array.from({ length: 400 }, () => "code").join(" ") + "\n```";
    const result = calculateReadingTime(`${words}\n\n${codeBlock}`);

    expect(result.words).toBe(250);
    expect(result.minutes).toBe(2);
  });

  it("strips markdown syntax such as headings and links", () => {
    const content = "# Heading\n\nRead [the docs](https://example.com) and **remember** this.";
    const result = calculateReadingTime(content);

    // Heading, docs, and, remember, this -> URL is dropped with the markdown link target.
    expect(result.words).toBeGreaterThan(0);
    expect(result.words).toBeLessThan(8);
  });
});

describe("filterPosts", () => {
  it("returns every post when no filter is applied", () => {
    expect(filterPosts(posts).map((post) => post.slug)).toEqual(posts.map((post) => post.slug));
    expect(filterPosts(posts, { query: "   ", category: "All" })).toHaveLength(posts.length);
  });

  it("filters by category", () => {
    const result = filterPosts(posts, { category: "Laravel" });
    expect(result.map((post) => post.slug)).toEqual(["laravel-api"]);
  });

  it("searches title, description, tags and category case-insensitively", () => {
    expect(filterPosts(posts, { query: "ATHENA" }).map((post) => post.slug)).toEqual(["aws-glue"]);
    expect(filterPosts(posts, { query: "transactions" }).map((post) => post.slug)).toEqual([
      "stock-ledger",
    ]);
    expect(filterPosts(posts, { query: "laravel" }).map((post) => post.slug)).toEqual([
      "laravel-api",
      "stock-ledger",
    ]);
  });

  it("requires every search term to match", () => {
    expect(filterPosts(posts, { query: "laravel ledger" }).map((post) => post.slug)).toEqual([
      "stock-ledger",
    ]);
    expect(filterPosts(posts, { query: "laravel aws" })).toEqual([]);
  });

  it("combines query and category filters", () => {
    expect(filterPosts(posts, { query: "pipeline", category: "AWS" })).toHaveLength(1);
    expect(filterPosts(posts, { query: "pipeline", category: "Laravel" })).toEqual([]);
  });

  it("returns an empty list for a query with no matches", () => {
    expect(filterPosts(posts, { query: "kubernetes" })).toEqual([]);
  });
});

describe("getRelatedPosts", () => {
  it("never includes the current post", () => {
    const related = getRelatedPosts(posts[0]!, posts, 3);
    expect(related.map((post) => post.slug)).not.toContain("laravel-api");
  });

  it("prefers posts sharing a category or tag", () => {
    const current = posts.find((post) => post.slug === "stock-ledger")!;
    const related = getRelatedPosts(current, posts, 1);
    // "laravel-api" shares the Laravel tag; others only share nothing or another category.
    expect(related.map((post) => post.slug)).toEqual(["laravel-api"]);
  });

  it("recognises the category match as the strongest signal", () => {
    const current = makePost({ slug: "other-laravel", category: "Laravel", tags: ["queues"] });
    const related = getRelatedPosts(current, [current, ...posts], 1);
    expect(related.map((post) => post.slug)).toEqual(["laravel-api"]);
  });

  it("fills remaining slots with the most recent posts when fewer matches exist", () => {
    const current = makePost({ slug: "unique", category: "DevOps", tags: ["ci"] });
    const related = getRelatedPosts(current, [current, ...posts], 3);
    expect(related).toHaveLength(3);
    expect(related.map((post) => post.slug)).not.toContain("unique");
  });

  it("respects the limit", () => {
    const current = makePost({ slug: "unique", category: "DevOps", tags: ["ci"] });
    expect(getRelatedPosts(current, [current, ...posts], 2)).toHaveLength(2);
  });
});

describe("getFeaturedPost", () => {
  it("returns the post flagged as featured", () => {
    expect(getFeaturedPost(posts)?.slug).toBe("aws-glue");
  });

  it("falls back to the first post when none is featured", () => {
    const plain = posts.map((post) => ({ ...post, featured: false }));
    expect(getFeaturedPost(plain)?.slug).toBe("laravel-api");
  });

  it("returns undefined for an empty list", () => {
    expect(getFeaturedPost([])).toBeUndefined();
  });
});

describe("extractHeadings", () => {
  const content = [
    "Intro paragraph.",
    "",
    "## First Section",
    "",
    "### A `code` Detail",
    "",
    "```md",
    "## Not a heading",
    "```",
    "",
    "## First Section",
    "",
    "### Closing Notes with **Bold** text",
  ].join("\n");

  it("extracts h2 and h3 headings with levels", () => {
    const headings = extractHeadings(content);
    expect(headings.map((heading) => heading.level)).toEqual([2, 3, 2, 3]);
  });

  it("strips inline markdown from heading text", () => {
    const headings = extractHeadings(content);
    expect(headings[1]?.text).toBe("A code Detail");
    expect(headings[3]?.text).toBe("Closing Notes with Bold text");
  });

  it("ignores headings inside code fences", () => {
    const texts = extractHeadings(content).map((heading) => heading.text);
    expect(texts).not.toContain("Not a heading");
  });

  it("generates unique slug ids for duplicate headings", () => {
    const ids = extractHeadings(content).map((heading) => heading.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids[0]).toBe("first-section");
    expect(ids[2]).toBe("first-section-1");
  });

  it("returns an empty array when there are no headings", () => {
    expect(extractHeadings("Just a paragraph.")).toEqual([]);
  });
});

describe("blog categories", () => {
  it("contains unique category names", () => {
    expect(new Set(BLOG_CATEGORIES).size).toBe(BLOG_CATEGORIES.length);
  });
});
