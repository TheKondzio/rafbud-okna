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
          <h3 className="mt-10 font-display text-lg font-semibold text-paper-100">Potrzebujesz czegoś konkretnego?</h3>
          <ul className="mt-4 flex flex-wrap gap-3">
            {services.filter((s) => !s.onHomepage).map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`} className="block rounded border border-ink-700 bg-ink-900 px-4 py-3 text-sm font-semibold text-paper-100 transition-colors hover:border-accent-light">{s.navLabel}</Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
