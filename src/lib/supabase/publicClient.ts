import { createClient } from "@supabase/supabase-js";
import { supabaseKey, supabaseUrl } from "@/lib/supabase/config";

// Tylko publiczne odczyty. Nie używa cookies(), więc strony mogą pozostać statyczne (ISR).
export const createPublicClient = () => createClient(supabaseUrl, supabaseKey, { auth: { persistSession: false } });
