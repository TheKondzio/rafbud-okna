import Image from "next/image";
import Link from "next/link";
import { IconCamera } from "@/components/ui/icons";
import { getCoverAlt } from "@/data/projects";
import type { Project } from "@/types";

const card =
  "group relative flex aspect-[4/3] w-full flex-col justify-end overflow-hidden rounded border border-ink-800 bg-ink-900 text-left transition-all duration-300 hover:-translate-y-1 hover:border-ink-600 hover:shadow-card";

/** Realizacja z panelu prowadzi do podstrony, a zdjęcie z folderu otwiera powiększenie. */
export function ProjectCard({ project, onZoom }: { project: Project; onZoom?: () => void }) {
  const inner = (
    <>
      {project.coverImage ? (
        <Image src={project.coverImage} alt={getCoverAlt(project)} fill quality={60} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center text-paper-600"><IconCamera className="h-8 w-8" /></span>
      )}
      {project.demo && <span className="absolute left-3 top-3 rounded-full border border-ink-600 bg-ink-950/85 px-2.5 py-1 text-xs font-semibold text-paper-200">Wizualizacja</span>}
      <span className="relative block bg-gradient-to-t from-ink-950 via-ink-950/85 to-transparent p-4 pt-12">
        <span className="block text-xs font-semibold uppercase tracking-wide text-accent-light">{[project.category, project.city].filter(Boolean).join(" · ")}</span>
        <span className="mt-1 block text-sm font-medium text-paper-100">{project.title}</span>
        {project.local && <span className="sr-only">, powiększ zdjęcie</span>}
      </span>
    </>
  );
  if (project.local) return <button type="button" onClick={onZoom} className={card}>{inner}</button>;
  return <Link href={`/realizacje/${project.slug}`} className={card}>{inner}</Link>;
}
