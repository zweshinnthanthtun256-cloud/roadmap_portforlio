import Link from "next/link";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { BrandMark } from "@/components/shared/brand-mark";
import { siteConfig } from "@/lib/site";

const footerColumns = [
  {
    heading: "Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Experience", href: "/experience" },
      { label: "Skills", href: "/skills" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "Projects", href: "/projects" },
      { label: "Engineering Journey", href: "/journey" },
      { label: "Technical Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border/70 bg-surface/40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 right-2 hidden select-none font-mono text-[9rem] font-semibold leading-none tracking-tighter text-foreground/[0.035] lg:block"
      >
        ZSTH
      </span>

      <div className="relative mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandMark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1.5 text-xs text-muted">
              <span aria-hidden="true" className="animate-blink size-1.5 rounded-full bg-success" />
              {siteConfig.availability}
            </p>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.heading} aria-label={column.heading} className="md:col-span-2">
              <h2 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-subtle">
                {column.heading}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="md:col-span-3">
            <h2 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-subtle">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
                >
                  <Github aria-hidden="true" className="size-4" />
                  GitHub
                  <ArrowUpRight aria-hidden="true" className="size-3 text-subtle" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
                >
                  <Linkedin aria-hidden="true" className="size-4" />
                  LinkedIn
                  <ArrowUpRight aria-hidden="true" className="size-3 text-subtle" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 break-all text-muted transition-colors hover:text-foreground"
                >
                  <Mail aria-hidden="true" className="size-4 shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.cv.href}
                  download={siteConfig.cv.fileName}
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
                >
                  <Download aria-hidden="true" className="size-4" />
                  Download CV (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border/70 pt-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} ZSTH Engineering · Zwe Shin Thant Htun. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            {siteConfig.location} · Built with Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
