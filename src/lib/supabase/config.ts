export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
/** Panel /admin i realizacje z bazy działają dopiero po wpisaniu danych Supabase. Bez nich strona korzysta ze zdjęć z folderów. */
export const supabaseConfigured = Boolean(supabaseUrl && supabaseKey);
