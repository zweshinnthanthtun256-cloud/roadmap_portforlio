"use client";

import { useEffect } from "react";

import Link from "next/link";

/**
 * Root error boundary — replaces the root layout when rendering the layout
 * itself fails, so it must render its own <html> and <body>.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app] Root error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#060a13",
          color: "#e9eff9",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
        }}
      >
        <main style={{ maxWidth: "32rem", padding: "2rem", textAlign: "center" }}>
          <p
            style={{
              margin: 0,
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#38d4ea",
            }}
          >
            ZSTH Engineering
          </p>
          <h1 style={{ margin: "0.9rem 0 0", fontSize: "1.9rem", lineHeight: 1.15 }}>
            The application could not start.
          </h1>
          <p style={{ margin: "1rem 0 0", color: "#94a3b9", lineHeight: 1.65, fontSize: "0.95rem" }}>
            An unexpected error occurred while loading the site shell. Please try again — if it
            keeps happening, come back in a few minutes.
          </p>
          <div style={{ marginTop: "1.75rem", display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={reset}
              style={{
                height: "2.75rem",
                padding: "0 1.4rem",
                borderRadius: "0.5rem",
                border: 0,
                background: "linear-gradient(120deg, #2563eb, #0e9fc0)",
                color: "#ffffff",
                fontSize: "0.9rem",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            <Link
              href="/"
              style={{
                height: "2.75rem",
                padding: "0 1.4rem",
                borderRadius: "0.5rem",
                border: "1px solid rgba(148,163,184,0.3)",
                color: "#e9eff9",
                fontSize: "0.9rem",
                fontWeight: 500,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Back to home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
