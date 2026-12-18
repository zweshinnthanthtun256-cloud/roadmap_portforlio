import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Download,
  Github,
  Globe2,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { isContactEmailConfigured } from "@/lib/contact";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Get in touch with Zwe Shin Thant Htun — Full-Stack Developer at AYA Bank in Yangon, open to remote and international opportunities in software, cloud and data engineering.",
  path: "/contact",
});

const gridStyle = {
  backgroundImage:
    "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)",
  backgroundSize: "32px 32px",
};

export default function ContactPage() {
  const emailDelivery = isContactEmailConfigured();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's start a conversation."
        description="Whether it's a full-stack role, a cloud or data team that values growth, or a question about something I've built — I read every message and reply personally."
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="success">Open to remote &amp; international roles</Badge>
          <Badge variant="cyan">Yangon, Myanmar · UTC+6:30</Badge>
          <Badge variant="default">Full-Stack · Cloud · Data</Badge>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 xl:col-span-8">
            <Reveal>
              <div className="shadow-soft rounded-2xl border border-border bg-surface p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent-2">
                      Send a message
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                      Tell me what you&apos;re working on
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-subtle">
                    <ShieldCheck aria-hidden="true" className="size-3" />
                    {emailDelivery ? "Direct email delivery" : "Opens your email app"}
                  </span>
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  Share a little context — the role or project, the team and what you&apos;d like
                  to know. Fields marked with <span className="text-accent-2">*</span> are
                  required.
                </p>

                <div className="mt-7">
                  <ContactForm emailDelivery={emailDelivery} />
                </div>
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-5 xl:col-span-4">
            <div className="space-y-5">
              <Reveal>
                <div className="shadow-soft rounded-2xl border border-border bg-surface p-6">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                    Direct contact
                  </p>
                  <ul className="mt-4 space-y-4 text-sm">
                    <li className="flex items-start gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent-2">
                        <Mail aria-hidden="true" className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-subtle">Email</p>
                        <a
                          href={`mailto:${siteConfig.email}`}
                          className="mt-0.5 block break-all font-medium text-foreground transition-colors hover:text-accent-2"
                        >
                          {siteConfig.email}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent-2">
                        <Linkedin aria-hidden="true" className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-subtle">LinkedIn</p>
                        <a
                          href={siteConfig.links.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-accent-2"
                        >
                          Zwe Shin Thant Htun
                          <ArrowUpRight aria-hidden="true" className="size-3.5 text-subtle" />
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent-2">
                        <Github aria-hidden="true" className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-subtle">GitHub</p>
                        <a
                          href={siteConfig.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-accent-2"
                        >
                          zweshinnthanthtun256-cloud
                          <ArrowUpRight aria-hidden="true" className="size-3.5 text-subtle" />
                        </a>
                      </div>
                    </li>
                  </ul>

                  <dl className="mt-5 grid gap-3 border-t border-border/70 pt-5 text-sm">
                    <div className="flex items-center gap-3">
                      <MapPin aria-hidden="true" className="size-4 shrink-0 text-accent-2" />
                      <dt className="sr-only">Location</dt>
                      <dd className="text-muted">Yangon, Myanmar</dd>
                    </div>
                    <div className="flex items-center gap-3">
                      <Globe2 aria-hidden="true" className="size-4 shrink-0 text-accent-2" />
                      <dt className="sr-only">Time zone</dt>
                      <dd className="text-muted">UTC+6:30 · flexible for remote teams</dd>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock aria-hidden="true" className="size-4 shrink-0 text-accent-2" />
                      <dt className="sr-only">Response time</dt>
                      <dd className="text-muted">I usually reply within a few business days.</dd>
                    </div>
                  </dl>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <div className="bg-panel-gradient relative overflow-hidden rounded-2xl border border-slate-800/80 p-6 text-slate-200">
                  <div aria-hidden="true" className="absolute inset-0 opacity-50" style={gridStyle} />
                  <div className="relative">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-cyan-300">
                      Good fit conversations
                    </p>
                    <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-slate-300">
                      <li className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-[9px] size-1 shrink-0 rounded-full bg-cyan-300" />
                        Full-stack roles with Laravel, PHP, Vue.js, React or TypeScript
                      </li>
                      <li className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-[9px] size-1 shrink-0 rounded-full bg-cyan-300" />
                        Teams with cloud or data engineering pathways where I can grow
                      </li>
                      <li className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-[9px] size-1 shrink-0 rounded-full bg-cyan-300" />
                        Remote and international opportunities
                      </li>
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2.5 border-t border-white/[0.08] pt-5">
                      <Link
                        href="/experience"
                        className="text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                      >
                        Review my experience
                      </Link>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <a
                        href={siteConfig.cv.href}
                        download={siteConfig.cv.fileName}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                      >
                        <Download aria-hidden="true" className="size-3.5" />
                        Download CV
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="rounded-2xl border border-border bg-surface/70 p-5 text-[13px] leading-relaxed text-muted">
                  <p className="font-medium text-foreground">A quick note on privacy</p>
                  <p className="mt-1.5">
                    {emailDelivery
                      ? "Messages sent through this form are delivered by email to my inbox and are only used to respond to your enquiry."
                      : "This form does not store or transmit anything itself — it prepares an email in your own mail app, so you stay in control of what is sent."}
                  </p>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
