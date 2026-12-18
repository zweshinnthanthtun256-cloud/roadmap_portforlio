"use client";

import { isValidElement, useRef, useState, type ComponentProps, type ReactElement } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

function getLanguage(children: ComponentProps<"pre">["children"]): string | null {
  if (!isValidElement(children)) return null;
  const element = children as ReactElement<{ className?: string }>;
  const className = element.props?.className ?? "";
  const match = /language-([\w-]+)/.exec(className);
  if (!match?.[1]) return null;
  const language = match[1].toLowerCase();
  return language === "plaintext" || language === "text" ? "text" : language;
}

function getText(children: ComponentProps<"pre">["children"]): string {
  if (typeof children === "string" || typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(getText).join("");
  if (!isValidElement(children)) return "";
  const element = children as ReactElement<{ children?: ComponentProps<"pre">["children"] }>;
  return getText(element.props?.children ?? "");
}

/**
 * Fenced code block rendered inside MDX with a language label and a copy button.
 * The source text also provides a plain-text fallback when JavaScript is unavailable.
 */
export function CodeBlock({ children, className, ...props }: ComponentProps<"pre">) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const language = getLanguage(children);
  const label = language ?? "code";

  async function handleCopy() {
    const text = preRef.current?.innerText ?? getText(children);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setFailed(false);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setFailed(true);
      window.setTimeout(() => setFailed(false), 2000);
    }
  }

  return (
    <div className="group not-prose my-7 overflow-hidden rounded-xl border border-slate-800/80 bg-[#081120] shadow-[0_24px_48px_-30px_rgba(2,8,23,0.9)]">
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.03] px-4 py-2.5">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
          <Terminal aria-hidden="true" className="size-3.5 text-cyan-300" />
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Code copied to clipboard" : `Copy ${label} code to clipboard`}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
        >
          {copied ? (
            <Check aria-hidden="true" className="size-3.5 text-emerald-300" />
          ) : (
            <Copy aria-hidden="true" className="size-3.5" />
          )}
          {copied ? "Copied" : failed ? "Press Ctrl+C" : "Copy"}
        </button>
      </div>
      <div className="scrollbar-thin overflow-x-auto">
        <pre ref={preRef} className={cn("py-4", className)} {...props}>
          {children}
        </pre>
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Code copied to clipboard." : ""}
      </span>
    </div>
  );
}
