import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { LeadForm } from "@/components/forms/LeadForm";
import { AskLink, PhoneLink, WhatsAppLink } from "@/components/ui/ContactLinks";
import { btnPrimary, btnSecondary } from "@/components/ui/buttonStyles";
import { IconWhatsapp, IconPhone } from "@/components/ui/icons";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { WarmInstallDiagram } from "@/components/sections/WarmInstallDiagram";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { getRelatedServices } from "@/data/services";
import { localSeoPages } from "@/data/localSeo";
import { site } from "@/data/site";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { getPublishedProjectsByService } from "@/lib/supabase/publicProjects";
import { nb } from "@/lib/text";
import type { Service } from "@/types";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-base leading-relaxed text-paper-300">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-light" />
          {nb(i)}
        </li>
      ))}
    </ul>
  );
}
const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <Reveal>
    <h2 className="font-display text-2xl font-semibold text-paper-100 sm:text-3xl">{nb(title)}</h2>
    {children}
  </Reveal>
);

export async function ServicePageTemplate({ service }: { service: Service }) {
  const projects = await getPublishedProjectsByService(service.slug, 3);

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={faqSchema(service.faq)} />
      <Breadcrumbs items={[{ label: "Strona główna", href: "/" }, { label: "Usługi", href: "/uslugi" }, { label: service.navLabel, href: `/${service.slug}` }]} />
      <ServiceHero service={service} />

      <section className="bg-ink-950 py-14 sm:py-20">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1fr_380px] lg:items-start">
            <div className="min-w-0 space-y-12">
              <Block title={service.scopeTitle}>
                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  {service.scope.map((h) => (
                    <div key={h.title} className="rounded border border-ink-800 bg-ink-900 p-5 transition-colors duration-300 hover:border-ink-600">
                      <dt className="font-display text-base font-semibold text-paper-100">{nb(h.title)}</dt>
                      <dd className="mt-2 text-sm leading-relaxed text-paper-300">{nb(h.description)}</dd>
                    </div>
                  ))}
                </dl>
              </Block>
              <Block title="Co zyskujesz"><Bullets items={service.benefits} /></Block>
              {service.signs && <Block title={service.signs.title}><Bullets items={service.signs.items} /></Block>}
              {service.sections.map((s) => (
                <Block key={s.title} title={s.title}>
                  {s.paragraphs.map((p) => <p key={p} className="mt-4 text-base leading-relaxed text-paper-300">{nb(p)}</p>)}
                  {service.slug === "montaz-okien-krakow" && <div className="mt-6"><WarmInstallDiagram /></div>}
                </Block>
              ))}
              <Block title="Od czego zależy cena">
                <p className="mt-4 text-base leading-relaxed text-paper-300">{nb(`Liczą się: ${service.priceFactors.join(", ")}. Wycena jest bezpłatna.`)}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <AskLink service={service.navLabel} place={`${service.slug}-cena`} className={btnPrimary}>Zamów bezpłatną wycenę</AskLink>
                  <PhoneLink place={`${service.slug}-cena`} className={btnSecondary}><IconPhone className="h-4 w-4" /> Zadzwoń</PhoneLink>
                </div>
              </Block>
              <Block title="Kraków i okolice">
                <p className="mt-4 text-base leading-relaxed text-paper-300">{nb(service.areaNote)}</p>
                <p className="mt-3 text-base leading-[2] text-paper-300">
                  Dojeżdżamy między innymi do miejscowości:{" "}
                  {localSeoPages.map((p, i) => (
                    <span key={p.slug}>{i > 0 && ", "}<Link href={`/${p.slug}`} className="text-paper-200 underline decoration-ink-600 underline-offset-4 hover:text-accent-light">{p.city}</Link></span>
                  ))}.
                </p>
              </Block>
              <div id="faq">
                <h2 className="font-display text-2xl font-semibold text-paper-100 sm:text-3xl">Pytania i&nbsp;odpowiedzi</h2>
                <div className="mt-6"><FaqAccordion items={service.faq} /></div>
              </div>
            </div>

            <div id="kontakt" className="scroll-mt-24 lg:[@media(min-height:66rem)]:sticky lg:[@media(min-height:66rem)]:top-24">
              <div className="rounded border border-ink-800 bg-ink-900 p-5 shadow-card sm:p-6">
                <h2 className="font-display text-xl font-bold text-paper-100">Bezpłatna wycena</h2>
                <p className="mb-6 mt-2 text-sm text-paper-300">Opisz sprawę, a&nbsp;oddzwonimy i&nbsp;ustalimy szczegóły.</p>
                <LeadForm usluga={service.navLabel} compact />
                <WhatsAppLink place={`${service.slug}-panel`} className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-paper-100 hover:text-accent-light">
                  <IconWhatsapp className="h-5 w-5 text-whatsapp" /> Wolisz napisać? WhatsApp
                </WhatsAppLink>
                {site.phone && (
                  <PhoneLink place={`${service.slug}-panel`} className="mt-5 flex items-center justify-center gap-2 border-t border-ink-800 pt-5 font-display text-lg font-bold text-paper-100 hover:text-accent-light">
                    <IconPhone className="h-5 w-5 text-accent-light" /> {site.phone}
                  </PhoneLink>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {projects.length > 0 && (
        <section className="border-t border-ink-800 bg-ink-900/40 py-16 sm:py-20">
          <Container>
            <SectionHeading title={`Realizacje: ${service.navLabel.toLowerCase()}`} />
            <div className="mt-8"><ProjectGrid projects={projects} limit={3} /></div>
          </Container>
        </section>
      )}

      <section className="border-t border-ink-800 bg-ink-950 py-16 sm:py-20">
        <Container>
          <SectionHeading title="Powiązane usługi" />
          <div className="mt-8"><ServiceGrid services={getRelatedServices(service)} /></div>
        </Container>
      </section>
    </>
  );
}
