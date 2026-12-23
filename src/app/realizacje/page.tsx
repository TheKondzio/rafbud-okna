import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { CtaBand } from "@/components/services/CtaBand";
import { projectCategories } from "@/data/projects";
import { getPublishedProjects } from "@/lib/supabase/publicProjects";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Realizacje: okna, moskitiery i parapety, Kraków",
  description:
    "Galeria okien, moskitier, parapetów i obróbek okiennych RAF-BUD z Krakowa i okolic. Wybierz kategorię, powiększ zdjęcia i zapytaj o wycenę.",
  path: "/realizacje",
});

// Realizacja opublikowana w panelu odświeża tę stronę od razu (revalidatePath), a poza tym co godzinę.
export const revalidate = 3600;

export default async function RealizacjePage() {
  const projects = await getPublishedProjects();

  return (
    <PageShell>
      <Breadcrumbs items={[{ label: "Strona główna", href: "/" }, { label: "Realizacje", href: "/realizacje" }]} />

      <section className="bg-ink-950 py-16 sm:py-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Portfolio"
            title="Nasze realizacje"
            description="Wybierz kategorię i kliknij zdjęcie, żeby je powiększyć."
          />
          {projects.some((p) => p.demo) && (
            <p className="mt-4 max-w-2xl text-sm text-paper-400">Obrazy oznaczone jako wizualizacje pokazują rodzaje prac i będą zastępowane zdjęciami z&nbsp;naszych montaży.</p>
          )}
        </Container>
      </section>

      <section className="bg-ink-950 pb-20">
        <Container>
          <ProjectGrid projects={projects} categories={projectCategories} />
        </Container>
      </section>
      <section className="border-t border-ink-800 bg-ink-900/40 py-14"><Container><CtaBand title="Chcesz podobny efekt u siebie?" /></Container></section>
    </PageShell>
  );
}
