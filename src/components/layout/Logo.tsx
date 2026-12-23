import Image from "next/image";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

/** Napis z ikoną okna albo własny plik, jeśli w site.ts ustawisz `logo`. */
export function Logo({ className }: { className?: string }) {
  if (site.logo)
    return <Image src={site.logo} alt={site.name} width={160} height={40} className={cn("h-9 w-auto object-contain", className)} />;
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect x="1.500" y="1.500" width="33" height="33" rx="4" fill="none" stroke="#f5f6f7" strokeWidth="3" />
        <path d="M18 3v30" stroke="#f5f6f7" strokeWidth="3" />
        <path d="M6.500 6.500h8v23h-8z" fill="#2f6fed" />
        <path d="M21.500 6.500h8v23h-8z" fill="#5b8ff9" />
      </svg>
      <span className="font-display text-lg font-extrabold leading-none tracking-wide text-paper-100">
        RAF<span className="text-accent-light">-BUD</span>
      </span>
    </span>
  );
}
