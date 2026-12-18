"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/blog-utils";
import { cn } from "@/lib/utils";

/**
 * Sticky article table of contents with scroll-spy highlighting.
 * Renders as a plain anchor list without JavaScript; enhances with an
 * IntersectionObserver when available.
 */
export function TableOfContents({ headings }: { headings: readonly Heading[] }) {
  const [activeId, setActiveId] = useState<string | null>(headings[0]?.id ?? null);

  useEffect(() => {
    if (headings.length === 0 || typeof IntersectionObserver === "undefined") return;

    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const first = visible[0]?.target.id;
        if (first) setActiveId(first);
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav aria-label="Table of contents">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
        On this page
      </p>
      <ul className="mt-3 space-y-0.5 border-l border-border">
        {headings.map((heading) => {
          const active = activeId === heading.id;
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l-2 py-1.5 text-[13px] leading-snug transition-colors",
                  heading.level === 2 ? "pl-3.5" : "pl-6",
                  active
                    ? "border-accent-2 font-medium text-foreground"
                    : "border-transparent text-muted hover:border-border-strong hover:text-foreground",
                )}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
