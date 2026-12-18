"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cloud, Code2, DatabaseZap, GraduationCap, Radio } from "lucide-react";
import { cn } from "@/lib/utils";

type Layer = {
  index: string;
  icon: typeof Code2;
  title: string;
  subtitle: string;
  status: string;
  statusClass: string;
  items: readonly string[];
};

const layers: readonly Layer[] = [
  {
    index: "01",
    icon: Code2,
    title: "Software Engineering",
    subtitle: "Production systems at AYA Bank",
    status: "Professional",
    statusClass: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
    items: ["Laravel", "PHP", "Vue.js", "REST APIs", "MySQL"],
  },
  {
    index: "02",
    icon: Cloud,
    title: "Cloud Engineering",
    subtitle: "Deploying today, building AWS depth",
    status: "Building",
    statusClass: "border-sky-400/25 bg-sky-400/10 text-sky-300",
    items: ["Linux", "GitLab CI/CD", "AWS", "Docker", "Terraform"],
  },
  {
    index: "03",
    icon: DatabaseZap,
    title: "Data Engineering",
    subtitle: "Structured learning toward 2029",
    status: "Learning",
    statusClass: "border-amber-400/25 bg-amber-400/10 text-amber-300",
    items: ["Python", "S3", "Glue", "Athena", "PySpark", "Airflow"],
  },
];

const gridStyle = {
  backgroundImage:
    "linear-gradient(to right, rgba(148,163,184,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.07) 1px, transparent 1px)",
  backgroundSize: "32px 32px",
};

/**
 * Hero system map — an always-dark instrument panel that shows the three
 * layers of the brand: software, cloud and data, with honest status labels.
 */
export function SystemVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      role="img"
      aria-label="ZSTH Engineering system map. Software Engineering: professional — Laravel, PHP, Vue.js, REST APIs, MySQL. Cloud Engineering: building — Linux, GitLab CI/CD, AWS, Docker, Terraform. Data Engineering: learning — Python, S3, Glue, Athena, PySpark, Airflow."
      className="relative mx-auto w-full max-w-[540px] pb-9 sm:pl-3"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="bg-panel-gradient relative overflow-hidden rounded-2xl border border-slate-800/80 text-slate-200 shadow-[0_40px_90px_-45px_rgba(2,8,23,0.95)]"
      >
        <div aria-hidden="true" className="absolute inset-0 opacity-60" style={gridStyle} />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent"
        />

        <div className="relative flex items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-3.5">
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.02em] text-slate-300">
            <Radio aria-hidden="true" className="size-3.5 text-cyan-300" />
            <span>
              zsth.engineering <span className="text-slate-600">/</span> system-map
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
            <span className="relative flex size-1.5" aria-hidden="true">
              <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
            </span>
            live
          </span>
        </div>

        <div className="relative p-5 sm:p-6">
          {layers.map((layer, layerIndex) => {
            const Icon = layer.icon;
            return (
              <div key={layer.index}>
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.18 + layerIndex * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.035] p-4 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-cyan-300">
                        <Icon aria-hidden="true" className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                          Layer {layer.index}
                        </p>
                        <p className="truncate text-[14px] font-medium tracking-tight text-slate-100">
                          {layer.title}
                        </p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 font-mono text-[10px] leading-4 tracking-wide",
                        layer.statusClass,
                      )}
                    >
                      {layer.status}
                    </span>
                  </div>

                  <p className="mt-3 text-[12px] leading-relaxed text-slate-400">{layer.subtitle}</p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {layer.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[10.5px] leading-none text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {layerIndex < layers.length - 1 ? (
                  <div
                    aria-hidden="true"
                    className="relative mx-auto h-8 w-px bg-gradient-to-b from-white/5 via-cyan-300/35 to-white/5"
                  >
                    {!prefersReducedMotion ? (
                      <motion.span
                        className="absolute -left-[2.5px] top-0 size-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.9)]"
                        animate={{ y: [2, 24], opacity: [0, 1, 1, 0] }}
                        transition={{
                          duration: 1.9,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: layerIndex * 0.7,
                        }}
                      />
                    ) : null}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="relative flex items-center justify-between gap-3 border-t border-white/[0.07] px-5 py-3.5 font-mono text-[10.5px] text-slate-400">
          <span>
            <span className="text-cyan-300">$</span> focus --target aws-cloud-data-engineering
          </span>
          <span className="hidden shrink-0 text-slate-500 sm:inline">2027 → 2029</span>
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-2 hidden items-center gap-2.5 rounded-xl border border-slate-700/80 bg-[#0a1426] px-3.5 py-2.5 text-[11px] text-slate-300 shadow-xl sm:flex">
        <span className="flex size-7 items-center justify-center rounded-lg border border-cyan-300/20 bg-cyan-300/10 text-cyan-300">
          <GraduationCap aria-hidden="true" className="size-3.5" />
        </span>
        <span className="leading-tight">
          <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-500">
            Currently learning
          </span>
          AWS · Docker · Terraform · Python
        </span>
      </div>
    </div>
  );
}
