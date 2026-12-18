import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Compass, FolderGit2, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "Page not found",
  description: "The page you were looking for could not be found.",
  robots: { index: false, follow: false },
};

const destinations = [
  {
    href: "/projects",
    label: "Projects",
    description: "Case studies across software, cloud and data.",
    icon: FolderGit2,
  },
  {
    href: "/journey",
    label: "Engineering Journey",
    description: "The 2027 → 2029 cloud and data roadmap.",
    icon: Compass,
  },
  {
    href: "/blog",
    label: "Blog",
    description: "Technical notes from production and learning.",
    icon: BookOpen,
  },
] as const;

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-fade-b absolute inset-0 opacity-70" />
        <div className="absolute -top-40 left-1/2 size-[440px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center sm:py-32 lg:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-2">
          Error 404 · Route not found
        </p>
        <p
          aria-hidden="true"
          className="text-gradient mt-4 font-mono text-[6.5rem] font-semibold leading-none tracking-tighter sm:text-[9rem]"
        >
          404
        </p>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
          This page took an unexpected detour.
        </h1>
        <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-muted">
          The link may be outdated, or the page may have moved. Everything worth reading is still
          one click away — start from the homepage or jump straight to a section.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="brand" size="lg">
            <Link href="/">
              <Home aria-hidden="true" />
              Back to home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/projects">
              View projects
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <ul className="mt-14 grid w-full gap-4 text-left sm:grid-cols-3">
          {destinations.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href} className="h-full">
                <Link
                  href={item.href}
                  className="shadow-soft group flex h-full flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
                >
                  <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent-2">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="mt-3.5 inline-flex items-center gap-1.5 text-sm font-semibold tracking-tight transition-colors group-hover:text-accent-2">
                    {item.label}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                  <span className="mt-1.5 text-[13px] leading-relaxed text-muted">
                    {item.description}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="mt-10 text-xs text-subtle">
          Think this is a broken link?{" "}
          <a
            href={`mailto:${siteConfig.email}?subject=Broken%20link%20on%20zsth.engineering`}
            className="font-medium text-muted underline underline-offset-4 transition-colors hover:text-foreground"
          >
            Let me know
          </a>
          .{" "}
          <Link
            href="/"
            className="inline-flex items-center gap-1 font-medium text-muted underline underline-offset-4 transition-colors hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="size-3" />
            Home
          </Link>
        </p>
      </div>
    </section>
  );
}
