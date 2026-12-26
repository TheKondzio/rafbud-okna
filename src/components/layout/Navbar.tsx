"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { AskLink, PhoneLink } from "@/components/ui/ContactLinks";
import { btnPrimary } from "@/components/ui/buttonStyles";
import { IconMenu, IconClose, IconPhone, IconChevronDown } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import { navLinks } from "@/data/nav";
import { site } from "@/data/site";
import { Logo } from "@/components/layout/Logo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState("");

  return (
    <header className="sticky top-0 z-50 border-b border-ink-800/80 bg-ink-950/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between sm:h-20">
        <Link href="/" className="shrink-0" aria-label="RAF-BUD, strona główna">
          <Logo className="lg:max-xl:h-10" />
        </Link>

        <nav className="hidden items-center gap-3.5 whitespace-nowrap lg:flex xl:gap-7">
          {navLinks.map((link) =>
            link.children ? (
              // Dropdown desktop: panel jest ZAWSZE w DOM (crawlable, działa bez JS),
              // widoczność przełącza czysty CSS (:hover na .group), bez stanu React.
              <div key={link.href} className="group relative">
                <Link
                  href={link.href}
                  className="flex items-center gap-1 py-2 text-[13px] font-medium text-paper-300 transition-colors xl:text-sm hover:text-paper-100"
                >
                  {link.label}
                  <IconChevronDown className="h-3.5 w-3.5" />
                </Link>
                <div className="invisible absolute left-0 top-full w-72 rounded border border-ink-800 bg-ink-900 py-2 opacity-0 shadow-card transition-opacity duration-150 group-has-[:focus-visible]:visible group-has-[:focus-visible]:opacity-100 group-hover:visible group-hover:opacity-100">
                  {link.children.map((child) => (
                    <div key={child.href}>
                      <Link
                        href={child.href}
                        className="flex items-center justify-between px-4 py-2.5 text-sm text-paper-300 hover:bg-ink-800 hover:text-paper-100"
                      >
                        {child.label}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium text-paper-300 transition-colors xl:text-sm hover:text-paper-100"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex xl:gap-4">
          {site.phone && (
            <PhoneLink place="naglowek" className="hidden items-center gap-2 whitespace-nowrap text-[13px] font-medium text-paper-100 hover:text-accent-light lg:flex xl:text-sm">
              <IconPhone className="h-4 w-4" />
              {site.phone}
            </PhoneLink>
          )}
          <AskLink place="naglowek" className={cn(btnPrimary, "whitespace-nowrap text-xs lg:max-xl:px-4")}>Bezpłatna wycena</AskLink>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
        {site.phone && (
          <PhoneLink place="naglowek-mobilny" className="flex h-11 items-center gap-1.5 whitespace-nowrap px-1 text-sm font-semibold text-paper-100">
            <IconPhone className="h-4 w-4 max-[359px]:hidden text-accent-light" />
            {site.phone.replace(/^\+48\s*/, "")}
          </PhoneLink>
        )}
        <button
          type="button"
          aria-label={open ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 flex h-11 w-11 items-center justify-center text-paper-100 lg:hidden"
        >
          {open ? <IconClose className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
        </button>
        </div>
      </Container>

      {/* Panel mobile — zawsze w DOM (ukryty przez CSS `hidden`, nie odmontowany),
          żeby wszystkie linki (w tym dropdown "Usługi") były obecne w statycznym HTML. */}
      <div className={cn("border-t border-ink-800 bg-ink-950 lg:hidden", open ? "block max-h-[calc(100dvh-4rem)] overflow-y-auto pb-24" : "hidden")}>
        <Container className="flex flex-col gap-1 py-4">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.href}>
                <button
                  type="button"
                  onClick={() => setOpenGroup((g) => (g === link.href ? "" : link.href))}
                  aria-expanded={openGroup === link.href}
                  className="flex w-full items-center justify-between rounded px-2 py-3 text-base font-medium text-paper-200 hover:bg-ink-900 hover:text-paper-100"
                >
                  {link.label}
                  <IconChevronDown className={cn("h-4 w-4 transition-transform", openGroup === link.href && "rotate-180")} />
                </button>
                <div className={cn("ml-2 flex-col gap-1 border-l border-ink-800 pl-3", openGroup === link.href ? "flex" : "hidden")}>
                  <Link href={link.href} onClick={() => setOpen(false)} className="rounded px-2 py-2.5 text-sm font-semibold text-paper-100 hover:bg-ink-900">
                    Zobacz wszystko
                  </Link>
                  {link.children.map((child) => (
                    <div key={child.href}>
                      <Link
                        href={child.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded px-2 py-2.5 text-sm text-paper-300 hover:bg-ink-900 hover:text-paper-100"
                      >
                        {child.label}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded px-2 py-3 text-base font-medium text-paper-200 hover:bg-ink-900 hover:text-paper-100"
              >
                {link.label}
              </Link>
            )
          )}
          <div className="mt-2 flex flex-col gap-3 border-t border-ink-800 pt-4">
            {site.phone && (
              <PhoneLink place="menu" className="flex items-center gap-2 px-2 text-base font-medium text-paper-200">
                <IconPhone className="h-4 w-4" />
                {site.phone}
              </PhoneLink>
            )}
            <AskLink className={cn(btnPrimary, "w-full")} onClick={() => setOpen(false)}>Zamów bezpłatną wycenę</AskLink>
          </div>
        </Container>
      </div>
    </header>
  );
}
