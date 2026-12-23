import "server-only";
import fs from "node:fs";
import path from "node:path";
import captions from "@/data/opisy-zdjec.json";
import { categoryMap } from "@/data/projects";
import type { Project } from "@/types";

// Realizacje bez bazy danych: zdjęcia z folderów public/realizacje/<kategoria>/.
// Podpis: src/data/opisy-zdjec.json albo nazwa pliku. Pliki „demo-…” to oznaczone
// wizualizacje; znikają, gdy w kategorii pojawi się pierwsze prawdziwe zdjęcie.
const fromFileName = (file: string) => {
  const t = file.replace(/\.\w+$/, "").replace(/[-_]+/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};

export function getLocalProjects(): Project[] {
  const lists = categoryMap.map(({ name, folder }) => {
    const dir = path.join(process.cwd(), "public", "realizacje", folder);
    const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f)).sort() : [];
    const real = files.filter((f) => !f.startsWith("demo-"));
    return (real.length ? real : files).map((f): Project => {
      const title = (captions as Record<string, string>)[f] ?? fromFileName(f);
      return {
        slug: `${folder}/${f}`,
        title,
        category: name,
        coverImage: `/realizacje/${folder}/${encodeURIComponent(f)}`,
        coverImageAlt: title,
        local: true,
        demo: f.startsWith("demo-"),
      };
    });
  });
  // Przeplatamy kategorie, żeby na początku było widać różne prace.
  const out: Project[] = [];
  for (let i = 0; i < Math.max(0, ...lists.map((l) => l.length)); i++) for (const l of lists) if (l[i]) out.push(l[i]!);
  return out;
}
