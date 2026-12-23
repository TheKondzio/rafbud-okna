import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { AskLink, PhoneLink } from "@/components/ui/ContactLinks";
import { btnPrimary, btnSecondary } from "@/components/ui/buttonStyles";
import { IconPhone } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import { site } from "@/data/site";

const facts = ["Bezpłatna wycena", "Profesjonalny montaż", "Serwis i regulacja okien", "Kraków i okolice"];

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-ink-950">
      <Image src={site.heroBackgroundImage} alt="Nowoczesny dom z dużymi przeszkleniami o zmierzchu" fill preload sizes="(max-width: 1023px) 150vw, 100vw" className="object-cover object-[60%_50%]" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-ink-950/95 via-ink-950/60 via-45% to-transparent lg:block" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/75 via-ink-950/55 to-ink-950/80 lg:hidden" />

      <Container className="relative py-16 sm:py-28 lg:flex lg:min-h-[38rem] lg:items-center lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-6 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-paper-300">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-light" />
            <span>Baza {site.baseIn}<span className="max-sm:hidden"> · dojazd do klienta</span></span>
          </p>
          <h1 className="font-display font-extrabold text-paper-100">
            <span className="block text-[2.75rem] leading-none sm:text-6xl xl:text-7xl">OKNA KRAKÓW</span>
            <span className="mt-4 block text-[1.05rem] leading-tight text-accent-light min-[400px]:text-xl sm:text-3xl">SPRZEDAŻ · MONTAŻ · SERWIS</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper-200">
            Profesjonalny montaż i&nbsp;serwis okien w&nbsp;Krakowie i&nbsp;okolicach. Nowoczesna stolarka okienna, moskitiery, parapety i&nbsp;kompleksowa obsługa od pomiaru po montaż.
          </p>
          <div className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:gap-4">
            <PhoneLink place="hero" className={cn(btnPrimary, "px-3 shadow-lg shadow-accent/25 sm:px-6")}>
              <IconPhone className="h-4 w-4" /> Zadzwoń teraz
            </PhoneLink>
            <AskLink className={cn(btnSecondary, "px-3 sm:px-6")}>Darmowa wycena</AskLink>
          </div>
        </div>
      </Container>

      <div className="relative border-t border-paper-100/15 bg-ink-950/60">
        <Container>
          <ul className="grid grid-cols-2 gap-x-6 py-2 text-sm font-medium text-paper-100 lg:grid-cols-4">
            {facts.map((f) => <li key={f} className="py-2.5">{f}</li>)}
          </ul>
        </Container>
      </div>
    </section>
  );
}
