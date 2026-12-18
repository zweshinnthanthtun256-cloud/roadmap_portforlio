import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/blog/article-card";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { getAllPostMeta } from "@/lib/blog";

export function ArticlesSection() {
  const posts = getAllPostMeta().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <Section id="writing">
      <SectionHeading
        index="06"
        eyebrow="Writing"
        title="Latest technical articles."
        description="Engineering notes from production work and from the cloud and data learning path — written to be useful, and clear about what is experience versus study."
        action={
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors hover:text-accent-2"
          >
            Read the blog
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        }
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <Reveal key={post.slug} delay={index * 0.07} className="h-full">
            <ArticleCard post={post} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
