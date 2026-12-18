"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronRight, Download, Github, Linkedin, Mail, Menu } from "lucide-react";
import { BrandMark } from "@/components/shared/brand-mark";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { isNavItemActive, mainNav } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-9 text-muted hover:text-foreground xl:hidden"
          aria-label="Open navigation menu"
        >
          <Menu aria-hidden="true" className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent
        title="Site navigation"
        description="Browse pages, profiles and contact options"
        className="p-0"
      >
        <div className="flex h-full flex-col overflow-y-auto">
          <div className="flex items-center border-b border-border px-5 py-4 pr-16">
            <BrandMark />
          </div>

          <nav aria-label="Mobile" className="flex-1 px-4 py-5">
            <p className="px-2 pb-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-subtle">
              Navigate
            </p>
            <ul className="space-y-1">
              {mainNav.map((item, index) => {
                const active = isNavItemActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors",
                        active
                          ? "bg-surface-2 text-foreground"
                          : "text-muted hover:bg-surface-2/60 hover:text-foreground",
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-[10.5px] tracking-wider",
                          active ? "text-accent-2" : "text-subtle",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">{item.title}</span>
                      <ChevronRight
                        aria-hidden="true"
                        className={cn("size-4", active ? "text-accent-2" : "text-subtle")}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="space-y-3 border-t border-border px-5 py-5">
            <div className="grid grid-cols-3 gap-2">
              <Button asChild variant="outline" size="sm" className="h-9">
                <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
                  <Github aria-hidden="true" />
                  GitHub
                </a>
              </Button>
              <Button asChild variant="outline" size="sm" className="h-9">
                <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin aria-hidden="true" />
                  LinkedIn
                </a>
              </Button>
              <Button asChild variant="outline" size="sm" className="h-9">
                <a href={`mailto:${siteConfig.email}`}>
                  <Mail aria-hidden="true" />
                  Email
                </a>
              </Button>
            </div>
            <Button asChild variant="brand" className="w-full">
              <a href={siteConfig.cv.href} download={siteConfig.cv.fileName}>
                <Download aria-hidden="true" />
                Download CV
              </a>
            </Button>
            <div className="flex items-center justify-between gap-2 pt-1 text-xs text-muted">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="animate-blink size-1.5 rounded-full bg-success" />
                {siteConfig.availability}
              </span>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 font-medium text-accent-2"
              >
                Contact <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
