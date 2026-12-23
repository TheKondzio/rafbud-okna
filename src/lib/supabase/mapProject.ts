import type { Project } from "@/types";
import type { RealizacjaRow, RealizacjaImageRow } from "@/lib/supabase/dbTypes";

export function mapRowToProject(row: RealizacjaRow, images: RealizacjaImageRow[] = []): Project {
  return {
    slug: row.slug,
    title: row.title,
    category: row.category as Project["category"],
    service: row.service_slug ?? undefined,
    city: row.city ?? undefined,
    product: row.product ?? undefined,
    date: row.work_year ?? undefined,
    description: row.full_description ?? row.short_description ?? undefined,
    coverImage: row.cover_image_url ?? undefined,
    coverImageAlt: row.cover_image_alt ?? undefined,
    images: images.map((img) => ({ src: img.url, alt: img.alt })),
    beforeImage: row.before_image_url ?? undefined,
    beforeImageAlt: row.before_image_alt ?? undefined,
    afterImage: row.after_image_url ?? undefined,
    afterImageAlt: row.after_image_alt ?? undefined,
  };
}
