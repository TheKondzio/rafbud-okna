import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { AskLink, PhoneLink } from "@/components/ui/ContactLinks";
import { btnPrimary, btnSecondary } from "@/components/ui/buttonStyles";
import { IconPhone } from "@/components/ui/icons";
import { site } from "@/data/site";
import { nb } from "@/lib/text";
import type { Service } from "@/types";

export function ServiceHero({ service }: { service: Service }) {
  return (
    <section className="relative overflow-hidden border-b border-ink-800 bg-ink-950">
      <Image src={service.image} alt={service.imageAlt} fill preload quality={60} sizes="(max-width: 640px) 150vw, 100vw" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-ink-950/75" />
      <Container className="relative flex flex-col items-center py-16 text-center sm:py-28">
        <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.1] text-paper-100 sm:text-5xl">{nb(service.heroTitle)}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper-200">{nb(service.heroSubtitle)}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <AskLink service={service.navLabel} className={btnPrimary}>Zamów bezpłatną wycenę</AskLink>
          <PhoneLink place={service.slug} className={btnSecondary}><IconPhone className="h-4 w-4" /> Zadzwoń: {site.phone}</PhoneLink>
        </div>
      </Container>
    </section>
  );
}
