import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { LocalSeoPageTemplate } from "@/components/local-seo/LocalSeoPageTemplate";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { getLocalSeoPageBySlug, localSeoPages } from "@/data/localSeo";
import { getServiceBySlug, services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Usługi (/montaz-okien-krakow) i miejscowości (/okna-skawina). Inne adresy = 404.
export const dynamicParams = false;
export const revalidate = 3600; // nowe realizacje z panelu pojawiają się bez publikowania strony od nowa
export const generateStaticParams = () => [...services, ...localSeoPages].map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  const page = service ?? getLocalSeoPageBySlug(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/${slug}`,
    images: service && [{ url: service.image, alt: service.imageAlt }],
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  const city = getLocalSeoPageBySlug(slug);
  if (!service && !city) notFound();
  return <PageShell>{service ? <ServicePageTemplate service={service} /> : <LocalSeoPageTemplate page={city!} />}</PageShell>;
}
