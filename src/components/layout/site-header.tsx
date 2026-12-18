"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { BrandMark } from "@/components/shared/brand-mark";
import { Button } from "@/components/ui/button";
import { isNavItemActive, mainNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <BrandMark />

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center">
            {mainNav.map((item) => {
              const active = isNavItemActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors",
                      active ? "text-foreground" : "text-muted hover:text-foreground",
                    )}
                  >
                    {item.title}
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="bg-brand-gradient absolute inset-x-3 -bottom-[15px] h-[2px] rounded-full"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <Button asChild variant="brand" size="sm" className="hidden h-9 px-4 sm:inline-flex">
            <Link href="/contact">
              Let&apos;s talk
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
