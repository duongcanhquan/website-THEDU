import { requireAdmin } from "@/services/auth";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { profileListSchema, type ProfileRecord } from "@/lib/validations/profile";
import type { Role } from "@/types/auth";

export async function listAccounts(): Promise<ProfileRecord[]> {
  await requireAdmin();
  if (!isSupabaseConfigured()) return [];

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, email, role, created_at")
    .order("created_at", { ascending: true });

  if (error || !data) return [];
  const parsed = profileListSchema.safeParse(data);
  return parsed.success ? parsed.data : [];
}

export async function updateAccountRole(
  userId: string,
  role: Role,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const actor = await requireAdmin();
  if (actor.id === userId) {
    return { ok: false, error: "Không thể đổi quyền của chính bạn" };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("profiles").update({ role }).eq("id", userId);
  if (error) return { ok: false, error: "Không cập nhật được quyền" };
  return { ok: true };
}
