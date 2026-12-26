import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { AskLink, PhoneLink } from "@/components/ui/ContactLinks";
import { btnPrimary, btnSecondary } from "@/components/ui/buttonStyles";
import { IconPhone, IconPin } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import { site } from "@/data/site";

const facts = ["Sprzedaż i montaż okien", "Serwis i regulacja", "Moskitiery i parapety", "Bezpłatna wycena"];

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-ink-950">
      {/* Na komputerze zdjęcie zajmuje prawą część baneru, żeby tekst nie zasłaniał domu. */}
      <div className="absolute inset-y-0 left-0 right-0 lg:left-[40%]">
        <Image src={site.heroBackgroundImage} alt="Biały dom z narożnym przeszkleniem i wyjściem na ogród" fill preload sizes="(max-width: 1023px) 150vw, 60vw" className="object-cover object-[35%_50%] lg:object-[0%_60%]" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-ink-950 via-ink-950/60 via-25% to-transparent to-60% lg:block" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/75 via-ink-950/55 to-ink-950/80 lg:hidden" />

      <Container className="relative py-10 sm:py-24 lg:flex lg:min-h-[38rem] lg:items-center lg:py-24">
        <div className="max-w-3xl">
          <h1 className="font-display font-extrabold text-paper-100">
            <span className="block text-2xl leading-tight text-accent-light sm:text-3xl">RAF-BUD<span className="sr-only"> – </span></span>
            <span className="mt-1 block text-[2.75rem] leading-none sm:text-6xl xl:text-7xl">OKNA KRAKÓW</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-paper-100 sm:text-lg">
            Sprzedaż, montaż i&nbsp;serwis okien. Wymiana stolarki okiennej, regulacja i&nbsp;naprawa okien, moskitiery, parapety oraz kompleksowa obróbka okienna.
          </p>
          <p className="mt-3 flex items-center gap-2.5 font-semibold text-paper-100">
            <IconPin className="h-5 w-5 shrink-0 text-accent-light" /> Działamy na terenie Krakowa i&nbsp;okolic.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <PhoneLink place="hero" className={cn(btnPrimary, "shadow-lg shadow-accent/25 sm:px-6")}>
              <IconPhone className="h-4 w-4" /> Zadzwoń i&nbsp;zapytaj o&nbsp;wycenę
            </PhoneLink>
            <AskLink place="hero" className={cn(btnSecondary, "sm:px-6")}>Zamów bezpłatną wycenę</AskLink>
            <Link href="#uslugi" className="inline-flex items-center justify-center px-3 py-3 text-sm font-semibold text-paper-100 underline decoration-accent-light decoration-2 underline-offset-8 hover:text-accent-light">Zobacz nasze usługi</Link>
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
