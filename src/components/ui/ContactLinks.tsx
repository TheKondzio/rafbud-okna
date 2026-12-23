"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { phoneE164 } from "@/data/site";
import { trackConversion, trackEvent } from "@/lib/tracking";

type Props = { children: ReactNode; className?: string; service?: string; onClick?: () => void };

/** Przewija do formularza na tej stronie i ustawia usługę. Gdy formularza nie ma, przechodzi do /kontakt. */
export function AskLink({ children, className, service, onClick }: Props) {
  function handle(e: MouseEvent) {
    onClick?.();
    const target = document.getElementById("kontakt");
    if (!target || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    if (service) window.dispatchEvent(new CustomEvent("wybierz-usluge", { detail: service }));
    target.scrollIntoView();
    document.getElementById("pole-imie")?.focus({ preventScroll: true });
  }
  return (
    <Link href="/kontakt#kontakt" className={className} onClick={handle}>
      {children}
    </Link>
  );
}

/** Dzwoni pod numer z src/data/site.ts. Dopóki numeru brak, prowadzi do formularza. */
export function PhoneLink({ children, className, place, onClick }: Omit<Props, "service"> & { place: string }) {
  if (!phoneE164) return <AskLink className={className} onClick={onClick}>{children}</AskLink>;
  return (
    <a
      href={`tel:${phoneE164}`}
      className={className}
      onClick={() => {
        onClick?.();
        trackEvent("click_to_call", { place });
        trackConversion("phone");
      }}
    >
      {children}
    </a>
  );
}
