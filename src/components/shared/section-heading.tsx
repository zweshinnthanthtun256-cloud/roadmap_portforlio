import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "left" && action ? "sm:flex-row sm:items-end sm:justify-between" : null,
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" ? "mx-auto text-center" : null)}>
        <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-2">
          <span
            aria-hidden="true"
            className={cn("h-px w-6 bg-accent-2/70", align === "center" ? "hidden" : "inline-block")}
          />
          {index ? <span className="text-subtle">{index}</span> : null}
          <span>{eyebrow}</span>
        </p>
        <h2 className="mt-3.5 text-3xl font-semibold leading-[1.12] sm:text-[2.15rem]">{title}</h2>
        {description ? (
          <p className="mt-4 text-[15.5px] leading-relaxed text-muted">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
