import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/types";
import { cn } from "@/lib/cn";
import { AskLink } from "@/components/ui/ContactLinks";

export function ServiceTile({ service, large = false, headingAs: H = "h3" }: { service: Service; large?: boolean; headingAs?: "h2" | "h3" }) {
  return (
    <article
      className={cn(
        "group relative flex min-h-[20rem] flex-col justify-end overflow-hidden rounded border border-ink-800 bg-ink-900 transition-all duration-300 hover:-translate-y-1 hover:border-ink-600 hover:shadow-card",
        large && "lg:min-h-[24rem]"
      )}
    >
      <Image
        src={service.image}
        alt={service.imageAlt}
        fill
        quality={60}
        sizes={large ? "(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/75 via-40% to-transparent to-85%" />
      <div className="relative p-6">
        <H className="font-display text-xl font-semibold text-paper-100">
          {/* Cały kafel prowadzi do podstrony; przycisk wyceny leży nad tym linkiem. */}
          <Link href={`/${service.slug}`} className="after:absolute after:inset-0">{service.tileTitle}</Link>
        </H>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-paper-200">{service.tileDescription}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <AskLink service={service.navLabel} className="relative z-10 rounded bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark">
            Zapytaj o&nbsp;wycenę
          </AskLink>
          <span aria-hidden="true" className="text-sm font-semibold text-accent-light transition-transform duration-300 group-hover:translate-x-1">Zobacz szczegóły →</span>
        </div>
      </div>
    </article>
  );
}
