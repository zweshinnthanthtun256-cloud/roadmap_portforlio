import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-lg border border-border bg-surface px-3.5 text-sm text-foreground shadow-sm transition-colors",
        "placeholder:text-subtle",
        "hover:border-border-strong",
        "focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
        "aria-invalid:border-rose-500/70 aria-invalid:focus-visible:ring-rose-500/25",
        "disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "flex min-h-32 w-full rounded-lg border border-border bg-surface px-3.5 py-3 text-sm leading-relaxed text-foreground shadow-sm transition-colors",
        "placeholder:text-subtle",
        "hover:border-border-strong",
        "focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
        "aria-invalid:border-rose-500/70 aria-invalid:focus-visible:ring-rose-500/25",
        "disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}

export function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      className={cn("text-[13px] font-medium leading-none text-foreground", className)}
      {...props}
    />
  );
}
