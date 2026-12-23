import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CtaBand } from "@/components/services/CtaBand";
import { BeforeAfter } from "@/components/projects/BeforeAfter";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { ZoomImages } from "@/components/projects/ZoomImages";
import { getCoverAlt, getBeforeAlt, getAfterAlt } from "@/data/projects";
import { getServiceBySlug } from "@/data/services";
import { getPublishedProjectBySlug } from "@/lib/supabase/publicProjects";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 3600;

// Opisy wpisywane w panelu bywają bardzo krótkie (40–80 znaków), a kilka
// realizacji miało identyczny. Krótki opis uzupełniamy tytułem realizacji
// (unikalnym) i informacją o firmie, żeby każdy wynik w Google miał pełny opis.
function projectMetaDescription(title: string, description?: string): string {
  const base = description?.trim() || "";
  if (base.length >= 110) return base;
  const lead = base ? `${base.replace(/\.?$/, ".")} ` : "";
  const full = `${lead}Realizacja: ${title}. RAF-BUD, okna Kraków i okolice.`;
  if (full.length <= 160) return full;
  // Cięcie na granicy słowa, żeby Google nie pokazywał uciętego wyrazu.
  return `${full.slice(0, full.lastIndexOf(" ", 157))}…`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: projectMetaDescription(project.title, project.description),
    path: `/realizacje/${project.slug}`,
    // Okładka realizacji jako obraz udostępniania (jeśli jest) — inaczej domyślny og-image.
    images: project.coverImage ? [{ url: project.coverImage, alt: getCoverAlt(project) }] : undefined,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);
  if (!project) notFound();

  const relatedService = project.service ? getServiceBySlug(project.service) : undefined;

  const photos = [
    ...(project.coverImage ? [{ src: project.coverImage, alt: getCoverAlt(project) }] : []),
    ...(project.images ?? []).map((im, i) => ({ src: im.src, alt: im.alt || `${project.title} — zdjęcie ${i + 1}` })),
  ];

  return (
    <PageShell>
      <Breadcrumbs
        items={[
          { label: "Strona główna", href: "/" },
          { label: "Realizacje", href: "/realizacje" },
          { label: project.title, href: `/realizacje/${project.slug}` },
        ]}
      />

      <section className="bg-ink-950 py-16 sm:py-20">
        <Container className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-light">
            {project.category}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-paper-100 sm:text-4xl">
            {project.title}
          </h1>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-paper-300">
            {project.city && <span>{project.city}</span>}
            {project.product && <span>{project.product}</span>}
            {project.date && <span>{project.date}</span>}
          </div>
          {project.description && (
            <p className="mt-6 text-base leading-relaxed text-paper-300">{project.description}</p>
          )}
        </Container>
      </section>

      {photos.length > 0 && (
      <section className="border-t border-ink-800 bg-ink-900/40 py-16">
        <Container>
          <ZoomImages images={photos} />
        </Container>
      </section>
      )}

      {(project.beforeImage || project.afterImage) && (
        <section className="border-t border-ink-800 bg-ink-950 py-16">
          <Container>
            <h2 className="mb-6 font-display text-xl font-semibold text-paper-100">Przed / Po</h2>
            <BeforeAfter
              beforeImage={project.beforeImage}
              beforeAlt={getBeforeAlt(project)}
              afterImage={project.afterImage}
              afterAlt={getAfterAlt(project)}
            />
          </Container>
        </section>
      )}

      <section className="border-t border-ink-800 bg-ink-900/40 py-14">
        <Container>
          <CtaBand title="Chcesz podobny efekt u siebie?" />
        </Container>
      </section>

      {relatedService && (
        <section className="border-t border-ink-800 bg-ink-950 py-16 sm:py-20">
          <Container>
            <ServiceGrid services={[relatedService]} />
          </Container>
        </section>
      )}
    </PageShell>
  );
}
