import { projectCategories } from "@/data/projects";

export type RealizacjaStatus = "draft" | "published";

export type RealizacjaRow = {
  id: string;
  slug: string;
  title: string;
  short_description: string | null;
  full_description: string | null;
  category: string;
  service_slug: string | null;
  city: string | null;
  product: string | null;
  work_year: string | null;
  cover_image_url: string | null;
  cover_image_alt: string | null;
  before_image_url: string | null;
  before_image_alt: string | null;
  after_image_url: string | null;
  after_image_alt: string | null;
  status: RealizacjaStatus;
  author_id: string | null;
  created_at: string;
  updated_at: string;
};

export type RealizacjaImageRow = {
  id: string;
  realizacja_id: string;
  url: string;
  alt: string;
  position: number;
};

export type RealizacjaWithImages = RealizacjaRow & {
  realizacja_images: RealizacjaImageRow[];
};

// Kategorie w panelu są te same co na stronie (src/data/projects.ts).
export const REALIZACJA_CATEGORIES = projectCategories;
