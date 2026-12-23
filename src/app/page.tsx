import { JsonLd } from "@/components/seo/JsonLd";
import { websiteSchema } from "@/lib/schema";
import { PageShell } from "@/components/layout/PageShell";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { WarmInstall } from "@/components/sections/WarmInstall";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Portfolio } from "@/components/sections/Portfolio";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

// Strona jest statyczna (szybka), a co godzinę odświeża się w tle, żeby pokazać nowe realizacje z panelu.
export const revalidate = 3600;

export default function Home() {
  return (
    <PageShell>
      <JsonLd data={websiteSchema()} />
      <Hero />
      <Services />
      <WhyUs />
      <WarmInstall />
      <HowItWorks />
      <Portfolio />
      <ServiceArea />
      <Faq />
      <Contact />
    </PageShell>
  );
}
