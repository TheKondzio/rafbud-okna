import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import { supabaseKey, supabaseUrl } from "@/lib/supabase/config";

// Klient używany w Server Components / Server Actions — odczytuje sesję
// zalogowanego użytkownika z cookies. Używa anon key (nie service role) —
// więc nadal podlega RLS jako zalogowany użytkownik, tak jak być powinno.
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    supabaseUrl,
    supabaseKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // Wywołane z Server Component (nie z akcji/route handlera) —
            // middleware.ts i tak odświeży sesję przy następnym żądaniu,
            // więc ten błąd jest bezpieczny do zignorowania.
          }
        },
      },
    }
  );
}
