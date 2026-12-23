import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WarmInstallDiagram } from "@/components/sections/WarmInstallDiagram";
import { Reveal } from "@/components/ui/Reveal";

export function WarmInstall() {
  return (
    <section id="cieply-montaz" className="bg-ink-950 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Ciepły montaż" title="Trzy warstwy, które decydują o cieple" description="Dobre okno może przewiewać, jeśli złącze z murem jest nieszczelne. Wybierz warstwę i zobacz, za co odpowiada." />
          <div className="mt-12"><WarmInstallDiagram /></div>
          <Link href="/montaz-okien-krakow" className="mt-6 inline-block py-3 text-sm font-semibold text-accent-light hover:text-paper-100">Więcej o montażu okien →</Link>
        </Reveal>
      </Container>
    </section>
  );
}
