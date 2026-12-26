import { allCities } from "@/data/localSeo";
import { services } from "@/data/services";
import { phoneE164, site, siteUrl } from "@/data/site";
import type { FaqItem, Service } from "@/types";

const businessId = `${siteUrl}/#business`;
const provider = { "@type": "HomeAndConstructionBusiness", "@id": businessId, name: site.name, url: siteUrl };

/** LocalBusiness: tylko dane wpisane w site.ts, bez wymyślonych ocen i adresów. */
export function businessSchema() {
  const { street, postalCode, city } = site.address;
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": businessId,
    name: site.name,
    url: siteUrl,
    image: `${siteUrl}/img/og.jpg`,
    logo: `${siteUrl}${site.logo || "/apple-icon.png"}`,
    ...(site.social.google && { hasMap: site.social.google }),
    description: "Sprzedaż, montaż i serwis okien w Krakowie i okolicach.",
    ...(phoneE164 && { telephone: phoneE164 }),
    ...(site.email && { email: site.email }),
    ...(site.nip && { taxID: site.nip }),
    ...(site.hoursSchema && { openingHours: site.hoursSchema }),
    ...(city && {
      address: {
        "@type": "PostalAddress",
        ...(street && { streetAddress: street }),
        ...(postalCode && { postalCode }),
        addressLocality: city,
        addressRegion: "małopolskie",
        addressCountry: "PL",
      },
    }),
    ...(sameAs.length && { sameAs }),
    areaServed: allCities.map((c) => ({ "@type": "City", name: c.city })),
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.navLabel, description: s.metaDescription, url: `${siteUrl}/${s.slug}` },
    })),
  };
}

/** Podpowiada Google nazwę witryny w wynikach. */
export const websiteSchema = () => ({ "@context": "https://schema.org", "@type": "WebSite", "@id": `${siteUrl}/#website`, name: site.name, alternateName: "RAF-BUD Okna Kraków", url: `${siteUrl}/`, inLanguage: "pl-PL", publisher: { "@id": businessId } });

export const serviceSchema = (s: Service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.heroTitle,
  serviceType: s.navLabel,
  description: s.metaDescription,
  url: `${siteUrl}/${s.slug}`,
  image: `${siteUrl}${s.image}`,
  provider,
  areaServed: allCities.map((c) => ({ "@type": "City", name: c.city })),
});

export const citySchema = (city: string, slug: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: `Montaż, wymiana i serwis okien: ${city}`,
  description,
  url: `${siteUrl}/${slug}`,
  provider,
  areaServed: { "@type": "City", name: city },
});

export const faqSchema = (items: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({ "@type": "Question", name: i.question, acceptedAnswer: { "@type": "Answer", text: i.answer } })),
});
