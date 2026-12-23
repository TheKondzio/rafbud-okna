import type { Project, ProjectCategory } from "@/types";
import { site } from "@/data/site";

/** Kategorie realizacji: nazwa, folder na zdjęcia i usługi, przy których się pokazują. */
export const categoryMap: { name: ProjectCategory; folder: string; services: string[] }[] = [
  { name: "Montaż w domach", folder: "montaz-w-domach", services: ["montaz-okien-krakow"] },
  { name: "Wymiana starych okien", folder: "wymiana-starych-okien", services: ["wymiana-okien-krakow", "naprawa-okien-krakow", "regulacja-okien-krakow", "serwis-okien-krakow"] },
  { name: "Okna PCV", folder: "okna-pcv", services: ["sprzedaz-okien-krakow", "drzwi-balkonowe-krakow"] },
  { name: "Moskitiery", folder: "moskitiery", services: ["moskitiery-krakow"] },
  { name: "Parapety", folder: "parapety", services: ["parapety-krakow"] },
  { name: "Obróbki okienne", folder: "obrobki-okienne", services: ["obrobka-okien-krakow"] },
];

export const projectCategories = categoryMap.map((c) => c.name);

export const getCoverAlt = (p: Project) => p.coverImageAlt || `${p.title} — ${site.name}`;
export const getBeforeAlt = (p: Project) => p.beforeImageAlt || `${p.title} — przed`;
export const getAfterAlt = (p: Project) => p.afterImageAlt || `${p.title} — po`;
