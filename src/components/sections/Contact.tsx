import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LeadForm } from "@/components/forms/LeadForm";
import { ContactCards } from "@/components/sections/ContactCards";

export function Contact({ headingAs, service }: { headingAs?: "h1" | "h2"; service?: string }) {
  return (
    <section id="kontakt" className="bg-ink-900/40 py-20 sm:py-28">
      <Container>
        <SectionHeading as={headingAs} eyebrow="Kontakt i wycena" title="Potrzebujesz nowych okien lub serwisu?" description="Opisz, co chcesz zrobić, i dołącz zdjęcia okien, jeśli je masz. Oddzwonimy i przygotujemy bezpłatną wycenę." />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="self-start rounded border border-ink-800 bg-ink-900 p-5 shadow-card sm:p-8"><LeadForm usluga={service} /></div>
          <ContactCards />
        </div>
      </Container>
    </section>
  );
}
