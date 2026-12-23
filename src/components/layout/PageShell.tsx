import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileCta } from "@/components/sections/StickyMobileCta";
import { site } from "@/data/site";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#tresc" className="sr-only z-[80] rounded bg-accent px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Przejdź do treści
      </a>
      {!site.phone && (
        <p className="bg-accent-light px-4 py-2 text-center text-sm font-medium text-ink-950">
          Wersja robocza. Wpisz numer telefonu i&nbsp;e-mail w&nbsp;pliku src/data/site.ts, a&nbsp;ten pasek zniknie.
        </p>
      )}
      <Navbar />
      <main id="tresc">{children}</main>
      <Footer />
      <StickyMobileCta />
    </>
  );
}
