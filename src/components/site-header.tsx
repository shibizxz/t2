"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/apply", label: "Apply" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-ink/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="flex min-w-0 items-center gap-3" onClick={() => setMenuOpen(false)}>
            <div className="metric-ring rounded-2xl border border-accent/30 bg-accent/10 px-3 py-2 text-sm font-semibold tracking-[0.24em] text-accent">
            SEF
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold uppercase tracking-[0.18em] text-accent sm:text-sm">SniperEdge Funde</p>
              <p className="hidden text-xs text-muted sm:block">Funded account service website</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-muted lg:flex">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/apply"
              className="hidden rounded-full border border-accent/35 bg-accent/15 px-5 py-3 text-sm font-medium text-white shadow-glow transition hover:-translate-y-0.5 sm:inline-flex"
            >
              Apply Now
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((current) => !current)}
              className="inline-flex rounded-2xl border border-line bg-white/5 p-3 text-white lg:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="mt-3 rounded-[1.5rem] border border-line bg-[#091525] p-3 lg:hidden">
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-sm font-medium text-white transition hover:bg-white/5"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/apply"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex w-full items-center justify-center rounded-2xl bg-accent px-4 py-3 text-sm font-semibold text-[#052415]"
            >
              Apply Now
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}
