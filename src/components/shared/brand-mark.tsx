import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("size-9 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="zsth-mark-gradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563eb" />
          <stop offset="1" stopColor="#0e9fc0" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#zsth-mark-gradient)" />
      <path
        d="M12 13.5h16L13 26.5h15"
        fill="none"
        stroke="white"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13.5" r="2.1" fill="#a5f3fc" />
      <circle cx="28" cy="26.5" r="2.1" fill="#a5f3fc" />
      <circle cx="28" cy="13.5" r="1.5" fill="white" fillOpacity="0.72" />
    </svg>
  );
}

export function BrandMark({
  className,
  showTagline = true,
}: {
  className?: string;
  showTagline?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="ZSTH Engineering — back to home"
      className={cn("group inline-flex items-center gap-2.5 rounded-lg", className)}
    >
      <BrandGlyph className="size-9 transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight text-foreground">
          ZSTH <span className="font-normal text-muted">Engineering</span>
        </span>
        {showTagline ? (
          <span className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-subtle">
            Zwe Shin Thant Htun
          </span>
        ) : null}
      </span>
    </Link>
  );
}
