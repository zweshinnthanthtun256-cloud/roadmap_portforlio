import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { SystemVisual } from "@/components/home/system-visual";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const heroFacts = [
  { label: "Currently", value: "Full-Stack Developer · AYA Bank" },
  { label: "Based in", value: "Yangon, Myanmar · Remote-ready" },
  { label: "Long-term focus", value: "AWS Cloud Data Engineering" },
] as const;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-fade-b absolute inset-0 opacity-80" />
        <div className="absolute -top-52 left-1/2 h-[540px] w-[860px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute right-[-12%] top-24 size-[380px] rounded-full bg-accent-2/10 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-14 sm:pt-18 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12 lg:px-8 lg:pb-28 lg:pt-24">
        <div>
          <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-border bg-surface/70 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.13em] text-muted backdrop-blur">
            <span className="inline-flex items-center gap-2 text-foreground">
              <span className="relative flex size-1.5" aria-hidden="true">
                <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-success" />
                <span className="relative inline-flex size-1.5 rounded-full bg-success" />
              </span>
              Open to opportunities
            </span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-border sm:block" />
            <span className="text-subtle">Remote · International</span>
          </div>

          <p className="mt-8 font-mono text-[11.5px] uppercase tracking-[0.22em] text-accent-2">
            ZSTH Engineering <span className="text-subtle">/ Portfolio</span>
          </p>

          <h1 className="mt-4 text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.1rem]">
            Zwe Shin Thant Htun<span className="text-accent-2">.</span>
          </h1>

          <p className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-base font-medium text-foreground/90 sm:text-lg">
            <span>Full-Stack Developer</span>
            <span aria-hidden="true" className="text-accent-2">
              /
            </span>
            <span>Cloud Engineering</span>
            <span aria-hidden="true" className="text-accent-2">
              /
            </span>
            <span>Data Engineering</span>
          </p>

          <p className="mt-6 max-w-xl text-[17px] font-medium leading-relaxed text-foreground">
            Building software, engineering cloud infrastructure, and transforming data.
          </p>
          <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-muted">
            I&apos;m a full-stack developer at AYA Bank in Yangon, building production Laravel
            applications and enterprise workflows. Today I&apos;m channelling that engineering
            discipline toward AWS cloud and data engineering — learning in the open, one
            documented build at a time.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild variant="brand" size="lg">
              <Link href="/projects">
                View Projects
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={siteConfig.cv.href} download={siteConfig.cv.fileName}>
                <Download aria-hidden="true" />
                Download CV
              </a>
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
            >
              <Github aria-hidden="true" className="size-4" />
              GitHub
              <ArrowUpRight aria-hidden="true" className="size-3.5 text-subtle" />
            </a>
            <span aria-hidden="true" className="hidden h-4 w-px bg-border sm:block" />
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
            >
              <Linkedin aria-hidden="true" className="size-4" />
              LinkedIn
              <ArrowUpRight aria-hidden="true" className="size-3.5 text-subtle" />
            </a>
            <span aria-hidden="true" className="hidden h-4 w-px bg-border sm:block" />
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
            >
              <Mail aria-hidden="true" className="size-4" />
              Email
            </a>
          </div>

          <dl className="mt-10 grid max-w-xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
            {heroFacts.map((fact) => (
              <div key={fact.label} className="bg-surface/85 px-4 py-3.5 backdrop-blur">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-[13px] font-medium leading-snug text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <SystemVisual />
      </div>
    </section>
  );
}
