import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AreaMap } from "@/components/sections/AreaMap";
import { AskLink } from "@/components/ui/ContactLinks";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { localSeoPages } from "@/data/localSeo";

export function ServiceArea({ headingAs }: { headingAs?: "h1" | "h2" }) {
  return (
    <section id="obszar" className="bg-ink-950 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading as={headingAs} eyebrow="Obszar działania" title="Montaż okien Kraków i okolice" description="Pracujemy przede wszystkim w Krakowie, we wszystkich dzielnicach. Bazę mamy w Kalwarii Zebrzydowskiej, więc dojeżdżamy też do Wadowic, Myślenic i miejscowości wokół Krakowa." />
        </Reveal>
        <Reveal className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <AreaMap />
          <div>
            <Link href="/uslugi" className="block rounded border border-accent/60 bg-ink-900 p-5 transition-colors hover:border-accent-light">
              <span className="flex items-center justify-between gap-3">
                <span className="font-display text-lg font-semibold text-paper-100">Kraków</span>
                <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-white">Główny obszar</span>
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-paper-300">Montaż, wymiana i serwis okien w domach, blokach i kamienicach.</span>
            </Link>
            <ul className="mt-3 grid grid-cols-2 gap-3">
              {localSeoPages.map((p) => (
                <li key={p.slug} className="grid">
                  <Link href={`/${p.slug}`} className="flex flex-wrap items-center gap-2 rounded border border-ink-800 bg-ink-900 px-4 py-3 text-sm font-medium text-paper-200 transition-colors hover:border-accent/60 hover:text-paper-100">{p.city}{p.city === site.address.city && <span className="rounded-full border border-accent-light px-2 py-0.5 text-xs text-accent-light">Baza</span>}</Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-paper-300">
              Nie ma Twojej miejscowości? <AskLink className="font-semibold text-accent-light hover:text-paper-100">Zapytaj o&nbsp;dojazd</AskLink>.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
