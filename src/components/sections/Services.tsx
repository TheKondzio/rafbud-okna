import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="uslugi" className="bg-ink-950 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Co robimy" title="Nasze usługi" description="Od sprzedaży i montażu okien po drobne naprawy. Wybierz usługę, żeby zobaczyć zakres prac, odpowiedzi na pytania i to, od czego zależy cena." />
          <div className="mt-12">
            <ServiceGrid services={services.filter((s) => s.onHomepage)} featured />
          </div>
          <p className="mt-8 text-sm text-paper-300">
            Okno trze, wieje albo się zacina? Zobacz też:{" "}
            <Link href="/regulacja-okien-krakow" className="font-semibold text-accent-light hover:text-paper-100">regulacja okien</Link>{" "}i{" "}
            <Link href="/naprawa-okien-krakow" className="font-semibold text-accent-light hover:text-paper-100">naprawa okien</Link>.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
