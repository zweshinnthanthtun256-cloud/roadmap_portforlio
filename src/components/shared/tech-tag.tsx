import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function TechTag({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border bg-surface-2/60 px-2 py-1 font-mono text-[11.5px] leading-none text-muted",
        className,
      )}
      {...props}
    />
  );
}
