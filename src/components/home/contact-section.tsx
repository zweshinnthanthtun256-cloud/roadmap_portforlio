import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { siteConfig } from "@/lib/site";

const gridStyle = {
  backgroundImage:
    "linear-gradient(to right, rgba(148,163,184,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.07) 1px, transparent 1px)",
  backgroundSize: "32px 32px",
};

const secondaryLinkClass =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/12 bg-white/[0.05] px-4 text-sm font-medium text-slate-100 transition-colors hover:border-white/25 hover:bg-white/10";

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-border/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="bg-panel-gradient relative isolate overflow-hidden rounded-3xl border border-slate-800/80 px-6 py-12 text-slate-200 sm:px-10 sm:py-14 lg:px-14">
            <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-60" style={gridStyle} />
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-24 -z-10 size-72 rounded-full bg-cyan-400/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 left-1/4 -z-10 size-64 rounded-full bg-blue-500/15 blur-3xl"
            />

            <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
                  07 / Contact
                </p>
                <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl">
                  Have a role, a project, or a question? Let&apos;s talk.
                </h2>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-400">
                  I&apos;m open to remote and international opportunities where I can contribute
                  as a full-stack engineer while growing toward cloud and data engineering.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
                  <span className="inline-flex items-center gap-2">
                    <span className="relative flex size-1.5" aria-hidden="true">
                      <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-emerald-400" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                    </span>
                    Available for remote work
                  </span>
                  <span className="inline-flex items-center gap-2 text-slate-400">
                    <MapPin aria-hidden="true" className="size-4" />
                    Yangon, Myanmar · UTC+6:30
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-[15px] font-medium text-slate-950 transition-colors hover:bg-slate-200"
                >
                  <Mail aria-hidden="true" className="size-4" />
                  Email me
                </a>
                <p className="break-all text-center font-mono text-[11.5px] text-slate-400">
                  {siteConfig.email}
                </p>

                <div className="mt-1 grid grid-cols-2 gap-3">
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={secondaryLinkClass}
                  >
                    <Linkedin aria-hidden="true" className="size-4" />
                    LinkedIn
                    <ArrowUpRight aria-hidden="true" className="size-3.5 text-slate-400" />
                  </a>
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={secondaryLinkClass}
                  >
                    <Github aria-hidden="true" className="size-4" />
                    GitHub
                    <ArrowUpRight aria-hidden="true" className="size-3.5 text-slate-400" />
                  </a>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                >
                  Or use the contact form
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
