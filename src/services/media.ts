import { isAllowedImageUrl } from "@/lib/image-hosts";
import { deleteR2Object } from "@/lib/r2";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { mediaSchema } from "@/lib/validations/site-content";
import { requireStaff, requireStaffAction } from "@/services/auth";
import type { MediaAsset } from "@/types/site-content";

function toAssets(rows: unknown): MediaAsset[] {
  if (!Array.isArray(rows)) return [];
  return rows.flatMap((row) => {
    const parsed = mediaSchema.safeParse(row);
    return parsed.success ? [parsed.data] : [];
  });
}

export async function listAdminMedia(): Promise<MediaAsset[]> {
  await requireStaff();
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("media")
    .select("id, url, alt, storage_key, created_at")
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return toAssets(data);
}

export async function registerMedia(input: {
  url: string;
  alt: string;
  storageKey: string;
}): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const access = await requireStaffAction();
  if (!access.ok) return access;
  if (!isAllowedImageUrl(input.url)) return { ok: false, error: "Ảnh phải nằm trên Cloudflare R2 của dự án" };
  const supabase = await createClient();
  const { data: existing } = await supabase.from("media").select("id").eq("url", input.url).maybeSingle();
  const current = mediaSchema.pick({ id: true }).safeParse(existing);
  if (current.success) return { ok: true, id: current.data.id };

  const { data, error } = await supabase
    .from("media")
    .insert({ url: input.url, alt: input.alt, storage_key: input.storageKey })
    .select("id")
    .single();
  const saved = mediaSchema.pick({ id: true }).safeParse(data);
  if (error || !saved.success) return { ok: false, error: "Không lưu được ảnh vào thư viện" };
  return { ok: true, id: saved.data.id };
}

export async function deleteMedia(id: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const access = await requireStaffAction();
  if (!access.ok) return access;
  const supabase = await createClient();
  const { data, error } = await supabase.from("media").delete().eq("id", id).select("storage_key").maybeSingle();
  const removed = mediaSchema.pick({ storage_key: true }).safeParse(data);
  if (error || !removed.success) return { ok: false, error: "Không xóa được ảnh" };
  if (removed.data.storage_key) await deleteR2Object(removed.data.storage_key);
  return { ok: true };
}
