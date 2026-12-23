import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqItems } from "@/data/faq";
import { faqSchema } from "@/lib/schema";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pytania o montaż, wymianę i serwis okien (FAQ)",
  description:
    "Odpowiedzi na najczęstsze pytania o wymianę, ciepły montaż, regulację i naprawę okien w Krakowie: koszt, przygotowanie, zgody i dojazd.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <PageShell>
      <JsonLd data={faqSchema(faqItems)} />
      <Breadcrumbs items={[{ label: "Strona główna", href: "/" }, { label: "FAQ", href: "/faq" }]} />

      <section className="bg-ink-950 py-16 sm:py-20">
        <Container className="max-w-3xl">
          <SectionHeading as="h1" eyebrow="Pytania i odpowiedzi" title="Najczęstsze pytania (FAQ)" align="center" />
          <div className="mt-10">
            <FaqAccordion items={faqItems} defaultOpenIndex={null} />
          </div>
        </Container>
      </section>

      <section className="border-t border-ink-800 bg-ink-900/40 py-16">
        <Container className="max-w-3xl text-center">
          <p className="text-sm text-paper-300">
            Masz pytanie o konkretną usługę? Każda podstrona ma własne FAQ:
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-0">
            {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/${s.slug}#faq`}
                  className="inline-block py-3 text-sm font-semibold text-accent-light hover:text-accent"
                >
                  {s.navLabel}
                </Link>
              ))}
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
