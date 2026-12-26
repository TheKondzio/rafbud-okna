"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { phoneE164, site, whatsappHref } from "@/data/site";
import { trackConversion, trackEvent } from "@/lib/tracking";

type Props = { children: ReactNode; className?: string; service?: string; place?: string; onClick?: () => void };

/** Przewija do formularza na tej stronie i ustawia usługę. Gdy formularza nie ma, przechodzi do /kontakt. */
export function AskLink({ children, className, service, place, onClick }: Props) {
  function handle(e: MouseEvent) {
    onClick?.();
    trackEvent("cta_click", { cta_id: "wycena", place: place ?? location.pathname, service });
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
export function PhoneLink({ children, className, place, label, onClick }: Omit<Props, "service"> & { label?: string }) {
  if (!phoneE164) return <AskLink className={className} place={place} onClick={onClick}>{children}</AskLink>;
  return (
    <a
      href={`tel:${phoneE164}`}
      aria-label={label}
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

export function EmailLink({ children, className, place }: Pick<Props, "className" | "place"> & { children?: ReactNode }) {
  return (
    <a href={`mailto:${site.email}`} className={className} onClick={() => trackEvent("click_email", { place })}>
      {children ?? site.email}
    </a>
  );
}

/** Otwiera rozmowę na WhatsApp. Znika, gdy w site.ts ustawisz whatsapp: false. */
export function WhatsAppLink({ children, className, place, label }: Pick<Props, "children" | "className" | "place"> & { label?: string }) {
  if (!whatsappHref) return null;
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={className}
      onClick={() => {
        trackEvent("click_whatsapp", { place });
        trackConversion("whatsapp");
      }}
    >
      {children}
    </a>
  );
}
