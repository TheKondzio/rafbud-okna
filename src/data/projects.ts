import type { Project, ProjectCategory } from "@/types";
import { site } from "@/data/site";

/** Kategorie realizacji: nazwa, folder na zdjęcia i usługi, przy których się pokazują. */
export const categoryMap: { name: ProjectCategory; folder: string; services: string[] }[] = [
  { name: "Okna i przeszklenia", folder: "okna-i-przeszklenia", services: ["okna-krakow", "okna-aluminiowe-krakow"] },
  { name: "Montaż w domach", folder: "montaz-w-domach", services: ["montaz-okien-krakow"] },
  { name: "Wymiana starych okien", folder: "wymiana-starych-okien", services: ["wymiana-okien-krakow"] },
  { name: "Drzwi tarasowe", folder: "drzwi-tarasowe", services: ["drzwi-balkonowe-krakow"] },
  { name: "Drzwi wejściowe", folder: "drzwi-wejsciowe", services: [] },
  { name: "Moskitiery", folder: "moskitiery", services: ["moskitiery-krakow", "montaz-moskitier-krakow"] },
  { name: "Parapety", folder: "parapety", services: ["parapety-krakow", "montaz-parapetow-krakow"] },
  { name: "Obróbki okienne", folder: "obrobki-okienne", services: ["obrobka-okien-krakow"] },
  { name: "Okna dachowe", folder: "okna-dachowe", services: [] },
];

export const projectCategories = categoryMap.map((c) => c.name);

export const getCoverAlt = (p: Project) => p.coverImageAlt || `${p.title} — ${site.name}`;
export const getBeforeAlt = (p: Project) => p.beforeImageAlt || `${p.title} — przed`;
export const getAfterAlt = (p: Project) => p.afterImageAlt || `${p.title} — po`;
