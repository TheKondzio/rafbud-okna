import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const reasons = [
  { title: "Mierzymy u Ciebie", description: "Okno musi pasować do otworu w ścianie. Dlatego przed zamówieniem sprawdzamy wymiary i stan ościeży na miejscu." },
  { title: "Najpierw sprawdzamy, czy da się naprawić", description: "Jeśli wystarczy regulacja albo nowa uszczelka, powiemy o tym, zamiast namawiać na nowe okna." },
  { title: "Bierzemy też małe zlecenia", description: "Możesz zamówić wymianę okien w całym domu, ale też regulację jednego okna lub jedną moskitierę." },
  { title: "Okna i wszystko wokół nich", description: "Parapety, moskitiery i obróbkę ościeży załatwisz razem z oknami, bez szukania kolejnych ekip." },
  { title: "Odbiór razem z Tobą", description: "Po montażu otwieramy i zamykamy każde skrzydło. Widzisz, że wszystko działa, zanim zakończymy pracę." },
  { title: "Cena przed rozpoczęciem prac", description: "Wycena jest bezpłatna i opisuje zakres. Dopiero wtedy decydujesz, czy zlecasz pracę." },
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
