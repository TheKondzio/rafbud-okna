import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AskLink, PhoneLink } from "@/components/ui/ContactLinks";
import { btnPrimary, btnSecondary } from "@/components/ui/buttonStyles";
import { IconPhone } from "@/components/ui/icons";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/seo/JsonLd";
import { localSeoPages, type LocalSeoPage } from "@/data/localSeo";
import { getServiceBySlug, services } from "@/data/services";
import { citySchema, faqSchema } from "@/lib/schema";
import { nb } from "@/lib/text";
import type { Service } from "@/types";

export function LocalSeoPageTemplate({ page }: { page: LocalSeoPage }) {
  const featured = page.featured.map(getServiceBySlug).filter((s): s is Service => Boolean(s));
  const rest = services.filter((s) => !page.featured.includes(s.slug));
  const nearby = localSeoPages
    .filter((p) => p.slug !== page.slug)
    .sort((a, b) => Math.hypot(a.lat - page.lat, (a.lon - page.lon) * 0.64) - Math.hypot(b.lat - page.lat, (b.lon - page.lon) * 0.64))
    .slice(0, 5);

  return (
    <>
      <JsonLd data={citySchema(page.city, page.slug, page.metaDescription)} />
      <JsonLd data={faqSchema(page.faq)} />
      <Breadcrumbs items={[{ label: "Strona główna", href: "/" }, { label: "Obszar działania", href: "/obszar-dzialania" }, { label: page.city, href: `/${page.slug}` }]} />

      <section className="border-b border-ink-800 bg-[radial-gradient(ellipse_at_top,rgba(47,111,237,0.16),transparent_55%)]">
        <Container className="flex flex-col items-center py-16 text-center sm:py-24">
          <h1 className="max-w-3xl font-display text-3xl font-bold leading-[1.1] text-paper-100 sm:text-5xl">Okna {nb(page.inCity)}: montaż, wymiana i&nbsp;serwis</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper-300">{nb(page.heroSubtitle)}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <AskLink className={btnPrimary}>Zapytaj o&nbsp;wycenę</AskLink>
            <PhoneLink place={page.slug} className={btnSecondary}><IconPhone className="h-4 w-4" /> Zadzwoń teraz</PhoneLink>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-2xl font-semibold text-paper-100 sm:text-3xl">{nb(page.topicTitle)}</h2>
            {page.intro.map((p) => <p key={p} className="mt-4 text-base leading-relaxed text-paper-300">{nb(p)}</p>)}
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-paper-100 sm:text-3xl">Pytania i&nbsp;odpowiedzi</h2>
            <div className="mt-5"><FaqAccordion items={page.faq} /></div>
          </div>
        </Container>
      </section>

      <section className="border-t border-ink-800 bg-ink-900/40 py-16 sm:py-20">
        <Container>
          <SectionHeading title={nb(`Co zrobimy ${page.inCity}`)} />
          <div className="mt-8"><ServiceGrid services={featured} /></div>
          <p className="mt-8 text-sm leading-[2.2] text-paper-400">
            Pozostałe usługi:{" "}
            {rest.map((s, i) => <span key={s.slug}>{i > 0 && ", "}<Link href={`/${s.slug}`} className="text-paper-200 underline decoration-ink-600 underline-offset-4 hover:text-accent-light">{s.navLabel.toLowerCase()}</Link></span>)}.
          </p>
          <p className="mt-2 text-sm leading-[2.2] text-paper-400">
            Pracujemy też w&nbsp;pobliżu:{" "}
            {nearby.map((p, i) => <span key={p.slug}>{i > 0 && ", "}<Link href={`/${p.slug}`} className="text-paper-200 underline decoration-ink-600 underline-offset-4 hover:text-accent-light">{p.city}</Link></span>)}.
          </p>
        </Container>
      </section>
      <Contact />
    </>
  );
}
