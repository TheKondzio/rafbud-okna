import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const reasons = [
  { title: "Profesjonalne podejście", description: "Każde zlecenie traktujemy tak samo poważnie: wymianę okien w całym domu i jedną zacinającą się klamkę." },
  { title: "Dokładne pomiary", description: "Mierzymy na miejscu i dobieramy produkty do Twoich otworów, a nie odwrotnie." },
  { title: "Kompleksowa obsługa", description: "Okna, parapety, moskitiery i obróbka w jednym zleceniu. Nie musisz koordynować kilku ekip." },
  { title: "Fachowy montaż", description: "Poziomujemy, mocujemy i uszczelniamy z myślą o tym, czego po wykończeniu już nie widać." },
  { title: "Serwis i opieka po montażu", description: "Okna z czasem wymagają regulacji. Wiesz, do kogo wtedy zadzwonić." },
  { title: "Bezpłatna wycena", description: "Najpierw poznajesz zakres prac i koszt, a dopiero potem decydujesz." },
];

export function WhyUs() {
  return (
    <section className="bg-ink-900/40 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Na czym możesz polegać" title="Dlaczego RAF-BUD?" />

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded border border-ink-800 bg-ink-800 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason) => (
              <div key={reason.title} className="bg-ink-950 p-6 transition-colors duration-300 hover:bg-ink-900 sm:p-8">
                <h3 className="font-display text-lg font-semibold text-paper-100">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-paper-300">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
