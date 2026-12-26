import type { MetadataRoute } from "next";
import { localSeoPages } from "@/data/localSeo";
import { services } from "@/data/services";
import { siteUrl } from "@/data/site";
import { getLocalProjects } from "@/lib/localProjects";
import { getAllPublishedSlugs } from "@/lib/supabase/publicProjects";

export const revalidate = 3600; // nowe realizacje trafiają tu bez publikowania strony od nowa

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const at = (path: string, priority: number, images?: string[]) => ({ url: `${siteUrl}${path}`, priority, ...(images && { images: images.map((i) => siteUrl + i) }) });
  return [
    at("", 1, ["/img/dom-z-naroznym-przeszkleniem.jpg"]),
    at("/uslugi", 0.9),
    ...services.map((s) => at(`/${s.slug}`, 0.9, [s.image])),
    ...localSeoPages.map((p) => at(`/${p.slug}`, 0.7)),
    at("/realizacje", 0.7, getLocalProjects().filter((p) => !p.demo).map((p) => p.coverImage!)),
    ...(await getAllPublishedSlugs()).map((s) => at(`/realizacje/${s}`, 0.4)),
    at("/obszar-dzialania", 0.6),
    at("/faq", 0.6),
    at("/kontakt", 0.6),
    at("/polityka-prywatnosci", 0.1),
    at("/polityka-cookies", 0.1),
  ];
}
