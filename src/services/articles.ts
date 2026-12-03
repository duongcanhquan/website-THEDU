import { parseArticles } from "@/lib/validations/article";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import type { Article } from "@/types/article";

export async function listPublishedArticles(): Promise<Article[]> {
  if (!isSupabaseConfigured()) return [];

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("articles")
    .select("id, title, excerpt, published_at")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error || !data) return [];
  return parseArticles(data as unknown);
}
