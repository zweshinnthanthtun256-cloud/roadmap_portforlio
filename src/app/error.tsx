"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app] Unexpected error:", error);
  }, [error]);

  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-fade-b absolute inset-0 opacity-70" />
        <div className="absolute -top-40 left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-warning/10 blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center sm:py-32 lg:px-8">
        <span className="flex size-14 items-center justify-center rounded-2xl border border-warning/30 bg-warning/10 text-warning">
          <AlertTriangle aria-hidden="true" className="size-6" />
        </span>
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-accent-2">
          Unexpected error
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Something went wrong on this page.
        </h1>
        <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-muted">
          The error has been logged. You can try loading this section again — if the problem
          continues, head back to the homepage or get in touch directly.
        </p>
        {error.digest ? (
          <p className="mt-4 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-[11px] text-subtle">
            Reference: {error.digest}
          </p>
        ) : null}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button type="button" variant="brand" size="lg" onClick={reset}>
            <RotateCcw aria-hidden="true" />
            Try again
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/">
              <Home aria-hidden="true" />
              Back to home
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
