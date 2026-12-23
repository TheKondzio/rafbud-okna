import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { Contact } from "@/components/sections/Contact";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Usługi: montaż, wymiana i serwis okien w Krakowie",
  description: "Pełna lista usług RAF-BUD: sprzedaż i montaż okien PCV, wymiana, serwis, regulacja, naprawa, moskitiery, parapety, drzwi balkonowe i obróbka.",
  path: "/uslugi",
});

export default function UslugiPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ label: "Strona główna", href: "/" }, { label: "Usługi", href: "/uslugi" }]} />
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading as="h1" eyebrow="Oferta" title="Usługi okienne w Krakowie" description="Sprzedajemy, montujemy i serwisujemy okna. Wybierz usługę, żeby sprawdzić zakres prac i to, od czego zależy cena." />
          <div className="mt-12"><ServiceGrid services={services} headingAs="h2" /></div>
        </Container>
      </section>
      <Contact />
    </PageShell>
  );
}
