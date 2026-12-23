import { createPublicClient } from "@/lib/supabase/publicClient";
import { mapRowToProject } from "@/lib/supabase/mapProject";
import { supabaseConfigured } from "@/lib/supabase/config";
import { categoryMap } from "@/data/projects";
import { getLocalProjects } from "@/lib/localProjects";
import type { Project } from "@/types";

export async function getPublishedProjects(): Promise<Project[]> {
  if (!supabaseConfigured) return getLocalProjects();
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("realizacje")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  // Dopóki w panelu nie ma opublikowanych prac, pokazujemy zdjęcia z folderów.
  if (error || !data?.length) return getLocalProjects();
  return data.map((row) => mapRowToProject(row));
}

export async function getPublishedProjectBySlug(slug: string): Promise<Project | null> {
  if (!supabaseConfigured) return null;
  const supabase = createPublicClient();
  const { data: row, error } = await supabase
    .from("realizacje")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error || !row) return null;

  const { data: images } = await supabase
    .from("realizacja_images")
    .select("*")
    .eq("realizacja_id", row.id)
    .order("position", { ascending: true });

  return mapRowToProject(row, images ?? []);
}

export async function getPublishedProjectsByService(serviceSlug: string, max = 6): Promise<Project[]> {
  const categories = categoryMap.filter((c) => c.services.includes(serviceSlug)).map((c) => c.name);
  const all = await getPublishedProjects();
  return all.filter((p) => (p.service ? p.service === serviceSlug : categories.includes(p.category))).slice(0, max);
}

export async function getAllPublishedSlugs(): Promise<string[]> {
  if (!supabaseConfigured) return [];
  const { data } = await createPublicClient().from("realizacje").select("slug").eq("status", "published");
  return (data ?? []).map((r) => r.slug);
}
