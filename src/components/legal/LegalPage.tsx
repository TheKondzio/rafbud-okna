import type { ReactNode } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/ui/Container";

export function LegalPage({ title, path, notice, children }: { title: string; path: string; notice?: ReactNode; children: ReactNode }) {
  return (
    <PageShell>
      <Breadcrumbs items={[{ label: "Strona główna", href: "/" }, { label: title, href: path }]} />
      <Container className="max-w-3xl py-16 leading-relaxed text-paper-300 [&_a]:text-accent-light [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-paper-100 [&_li]:mt-2 [&_p]:mt-4 [&_strong]:text-paper-100 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        <h1 className="font-display text-3xl font-semibold text-paper-100 sm:text-4xl">{title}</h1>
        {notice && <div className="mt-6 rounded border border-dashed border-accent-light p-5 text-sm text-paper-100">{notice}</div>}
        {children}
      </Container>
    </PageShell>
  );
}
