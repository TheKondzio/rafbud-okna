import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { CtaBand } from "@/components/services/CtaBand";
import { Container } from "@/components/ui/Container";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Obszar działania: montaż okien Kraków i okolice",
  description:
    "Montaż, wymiana i serwis okien w Krakowie, Skawinie, Wieliczce, Niepołomicach, Zabierzowie, Myślenicach, Wadowicach i okolicy. Sprawdź mapę.",
  path: "/obszar-dzialania",
});

export default function ObszarDzialaniaPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ label: "Strona główna", href: "/" }, { label: "Obszar działania", href: "/obszar-dzialania" }]} />
      <ServiceArea headingAs="h1" />
      <section className="border-t border-ink-800 bg-ink-900/40 py-14">
        <Container>
          <CtaBand title="Nie jesteś pewien, czy dojedziemy do Ciebie?" />
        </Container>
      </section>
    </PageShell>
  );
}
