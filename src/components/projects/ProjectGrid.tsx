"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Lightbox } from "@/components/projects/Lightbox";
import { getCoverAlt } from "@/data/projects";
import type { Project, ProjectCategory } from "@/types";

export function ProjectGrid({ projects, categories, limit }: { projects: Project[]; categories?: ProjectCategory[]; limit?: number }) {
  const [active, setActive] = useState<string>("Wszystkie");
  const [zoom, setZoom] = useState<number | null>(null);
  const filtered = projects.filter((p) => active === "Wszystkie" || p.category === active).slice(0, limit);
  const zoomable = filtered.filter((p) => p.local && p.coverImage);

  return (
    <div>
      {categories && (
        <div role="group" aria-label="Kategoria realizacji" className="mb-8 flex flex-wrap gap-2">
          {["Wszystkie", ...categories.filter((c) => projects.some((p) => p.category === c))].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={active === c}
              onClick={() => setActive(c)}
              className={cn(
                "min-h-11 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors",
                active === c ? "border-accent bg-accent text-white" : "border-ink-600 text-paper-300 hover:border-paper-300 hover:text-paper-100"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => <ProjectCard key={p.slug} project={p} onZoom={() => setZoom(zoomable.indexOf(p))} />)}
      </div>
      {limit && (
        <Link href="/realizacje" className="mt-5 inline-block py-3 text-sm font-semibold text-accent-light hover:text-paper-100">Zobacz wszystkie realizacje →</Link>
      )}
      <Lightbox images={zoomable.map((p) => ({ src: p.coverImage!, alt: getCoverAlt(p), demo: p.demo }))} index={zoom} onChange={setZoom} />
    </div>
  );
}
