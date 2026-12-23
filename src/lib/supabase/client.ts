import { createBrowserClient } from "@supabase/ssr";
import { supabaseKey, supabaseUrl } from "@/lib/supabase/config";

// Klucz „anon” jest celowo publiczny: uprawnień pilnuje RLS w bazie (supabase/schema.sql).
export const createClient = () => createBrowserClient(supabaseUrl, supabaseKey);
