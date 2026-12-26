import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

/** Adresy poprzedniej strony (WordPress), które są jeszcze w Google. Pozostałe prowadzą na stronę główną. */
const staryAdres: Record<string, string> = { "379": "/kontakt" };

export async function proxy(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("page_id");
  if (request.nextUrl.pathname === "/" && id !== null) return NextResponse.redirect(new URL(staryAdres[id] ?? "/", request.url), 301);
  return updateSession(request);
}

// Zwykłe wejścia na stronę nie przechodzą przez ten plik, więc nie spowalnia on strony.
export const config = {
  matcher: ["/admin/:path*", { source: "/", has: [{ type: "query", key: "page_id" }] }],
};
