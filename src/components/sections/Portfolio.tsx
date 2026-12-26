import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Reveal } from "@/components/ui/Reveal";
import { projectCategories } from "@/data/projects";
import { getPublishedProjects } from "@/lib/supabase/publicProjects";

export async function Portfolio() {
  const projects = await getPublishedProjects();
  return (
    <section id="realizacje" className="bg-ink-900/40 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Portfolio" title="Nasze realizacje" description="Okna, duże przeszklenia, drzwi, moskitiery i obróbki. Kliknij zdjęcie, żeby je powiększyć." />
          <div className="mt-10"><ProjectGrid projects={projects} categories={projectCategories} limit={9} /></div>
        </Reveal>
      </Container>
    </section>
  );
}
