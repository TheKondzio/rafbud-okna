import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Contact } from "@/components/sections/Contact";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Kontakt i bezpłatna wycena okien, Kraków",
  description:
    "Skontaktuj się z RAF-BUD: montaż, wymiana i serwis okien w Krakowie i okolicach. Zadzwoń: 508 913 198 lub wyślij formularz.",
  path: "/kontakt",
});

export default function KontaktPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ label: "Strona główna", href: "/" }, { label: "Kontakt", href: "/kontakt" }]} />
      <Contact headingAs="h1" />
    </PageShell>
  );
}
