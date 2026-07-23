"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV } from "@/lib/content";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-bg/80 backdrop-blur-md backdrop-saturate-150">
      <div className="wrap flex h-[66px] items-center justify-between">
        <Link href="/" aria-label="ObservSMART home" className="flex items-center gap-2.5">
          <Logo className="h-[22px] w-[22px]" />
          <span className="text-[19px] font-bold tracking-[-0.02em] text-ink">
            Observ<span className="text-brand">SMART</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-[30px] lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`text-[15px] font-medium transition-colors hover:text-ink ${
                isActive(n.href) ? "text-ink" : "text-muted"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3.5">
          <Link href="/learn-more" className="btn btn-primary hidden sm:inline-flex">
            Book a demo
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-lg border border-hairline text-ink lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="border-t border-hairline bg-surface px-7 pb-5 pt-3.5 lg:hidden"
          onClick={() => setOpen(false)}
        >
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="block py-2.5 text-[17px] font-medium text-ink">
              {n.label}
            </Link>
          ))}
          <Link href="/learn-more" className="btn btn-primary mt-3 w-full">
            Book a demo
          </Link>
        </nav>
      )}
    </header>
  );
}
