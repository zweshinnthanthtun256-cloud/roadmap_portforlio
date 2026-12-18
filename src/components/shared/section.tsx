import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Consistent page section: bordered, generous rhythm, centred container. */
export function Section({ className, children, ...props }: ComponentProps<"section">) {
  return (
    <section className={cn("border-t border-border/70 py-20 sm:py-24", className)} {...props}>
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">{children}</div>
    </section>
  );
}
