import type { ReactNode } from "react";
import { GraduationCap, Info, Lightbulb, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

type CalloutType = "note" | "tip" | "warning" | "learning";

const calloutStyles: Record<
  CalloutType,
  { icon: typeof Info; container: string; label: string; defaultTitle: string }
> = {
  note: {
    icon: Info,
    container: "border-accent/25 bg-accent/[0.06]",
    label: "text-accent",
    defaultTitle: "Note",
  },
  tip: {
    icon: Lightbulb,
    container: "border-accent-2/25 bg-accent-2/[0.06]",
    label: "text-accent-2",
    defaultTitle: "Tip",
  },
  warning: {
    icon: TriangleAlert,
    container: "border-warning/30 bg-warning/[0.07]",
    label: "text-warning",
    defaultTitle: "Keep in mind",
  },
  learning: {
    icon: GraduationCap,
    container: "border-success/25 bg-success/[0.06]",
    label: "text-success",
    defaultTitle: "Learning note",
  },
};

/**
 * Editorial callout used inside MDX articles.
 * <Callout type="warning" title="...">content</Callout>
 */
export function Callout({
  type = "note",
  title,
  children,
  className,
}: {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  const style = calloutStyles[type] ?? calloutStyles.note;
  const Icon = style.icon;

  return (
    <aside
      className={cn(
        "not-prose my-7 flex gap-3.5 rounded-xl border px-4 py-4 sm:px-5",
        style.container,
        className,
      )}
    >
      <Icon aria-hidden="true" className={cn("mt-0.5 size-[18px] shrink-0", style.label)} />
      <div className="min-w-0 flex-1">
        <p className={cn("font-mono text-[10.5px] font-medium uppercase tracking-[0.16em]", style.label)}>
          {title ?? style.defaultTitle}
        </p>
        <div className="mt-1.5 space-y-2 text-[14.5px] leading-relaxed text-foreground/88 [&_a]:font-medium [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_code]:rounded [&_code]:border [&_code]:border-border [&_code]:bg-surface-2/70 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.86em] [&_ol]:list-decimal [&_ol]:pl-5 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:pl-5">
          {children}
        </div>
      </div>
    </aside>
  );
}
