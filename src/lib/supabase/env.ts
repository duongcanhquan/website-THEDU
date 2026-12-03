export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

/** Chỉ để xem layout khi máy local chưa có khóa Supabase. */
export function allowDevAdminPreview(): boolean {
  return process.env.NODE_ENV === "development" && !isSupabaseConfigured();
}
