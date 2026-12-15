"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { cn } from "@/lib/utils";
import { Menu } from "@/components/retroui/icons";

const resumeHref = "/CV_Daniel_Hachac_Salas_Harvard_EN%20(2).pdf";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="sticky top-4 z-50 px-4">
      <header
        data-soft-shadow
        className="mx-auto max-w-[680px] rounded-xl border border-border bg-background/90 shadow-sm backdrop-blur-md"
      >
        <div className="grid h-12 grid-cols-[1fr_auto_1fr] items-center px-2">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="quick-links"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-foreground hover:bg-muted"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link
            href="/"
            className="text-sm font-medium text-foreground"
          >
            Daniel Salas
          </Link>

          <div className="flex items-center justify-end gap-1">
            <Link
              href={resumeHref}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-lg px-2 py-1.5 font-mono text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              CV
            </Link>
            <ThemeToggle className="h-9 w-9 border-0 bg-transparent text-foreground shadow-none hover:translate-x-0 hover:translate-y-0 hover:bg-muted active:translate-x-0 active:translate-y-0" />
          </div>
        </div>

        {open && (
          <nav
            id="quick-links"
            aria-label="Quick links"
            className="flex flex-col border-t border-border p-2"
          >
            {quickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
"rounded-lg px-3 py-2 text-sm hover:bg-muted",
                  pathname === item.href
                    ? "text-[#2f7a58] dark:text-[#b5dcc8]"
                    : "text-muted-foreground hover:text-foreground  ",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={resumeHref}
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              Resume
            </Link>
          </nav>
        )}
      </header>
    </div>
  );
}
