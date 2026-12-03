import { isAllowedImageUrl } from "@/lib/image-hosts";
import { richTextIsEmpty, sanitizeRichText } from "@/lib/html";
import { slugify } from "@/lib/slug";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { programSchema, type ProgramFormInput, type ProgramRecord } from "@/lib/validations/program";
import { requireStaff, requireStaffAction } from "@/services/auth";
import { z } from "zod";

const programRowSchema = programSchema.extend({
  thumbnail_url: z.string().nullable(),
});

function toProgram(row: unknown): ProgramRecord | null {
  const parsed = programRowSchema.safeParse(row);
  if (!parsed.success) return null;
  return { ...parsed.data, thumbnail_url: parsed.data.thumbnail_url ?? "" };
}

function toPrograms(rows: unknown): ProgramRecord[] {
  if (!Array.isArray(rows)) return [];
  return rows.flatMap((row) => {
    const program = toProgram(row);
    return program ? [program] : [];
  });
}

const columns =
  "id, title, slug, category, country, tuition_fee, scholarship_info, duration, thumbnail_url, summary, content, is_featured, status, created_at";

export async function listPublishedPrograms(): Promise<ProgramRecord[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("programs")
    .select(columns)
    .eq("status", "published")
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return toPrograms(data);
}

export async function getPublishedProgram(slug: string): Promise<ProgramRecord | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("programs")
    .select(columns)
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error || !data) return null;
  return toProgram(data);
}

export async function listAdminPrograms(): Promise<ProgramRecord[]> {
  await requireStaff();
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("programs")
    .select(columns)
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return toPrograms(data);
}

export async function getProgram(id: string): Promise<ProgramRecord | null> {
  await requireStaff();
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.from("programs").select(columns).eq("id", id).maybeSingle();
  if (error || !data) return null;
  return toProgram(data);
}

async function nextSlug(title: string): Promise<string> {
  const supabase = await createClient();
  const root = slugify(title);
  for (let index = 0; index < 20; index += 1) {
    const candidate = index === 0 ? root : `${root}-${index + 1}`;
    const { data } = await supabase.from("programs").select("id").eq("slug", candidate).maybeSingle();
    if (!data) return candidate;
  }
  return `${root}-${crypto.randomUUID().slice(0, 8)}`;
}

export async function saveProgram(
  input: ProgramFormInput,
): Promise<{ ok: true; id: string; slug: string } | { ok: false; error: string }> {
  const access = await requireStaffAction();
  if (!access.ok) return access;
  if (input.thumbnail_url && !isAllowedImageUrl(input.thumbnail_url)) {
    return { ok: false, error: "Ảnh phải nằm trên Unsplash hoặc Cloudflare R2 của dự án" };
  }
  const content = sanitizeRichText(input.content);
  if (richTextIsEmpty(content)) return { ok: false, error: "Nội dung không được để trống" };

  const supabase = await createClient();
  const payload = {
    title: input.title,
    category: input.category,
    country: input.country,
    tuition_fee: input.tuition_fee,
    scholarship_info: input.scholarship_info,
    duration: input.duration,
    thumbnail_url: input.thumbnail_url || null,
    summary: input.summary,
    content,
    is_featured: input.is_featured,
    status: input.status,
  };

  if (input.id) {
    const { data, error } = await supabase
      .from("programs")
      .update(payload)
      .eq("id", input.id)
      .select("id, slug")
      .maybeSingle();
    const saved = z.object({ id: z.uuid(), slug: z.string() }).safeParse(data);
    if (error || !saved.success) return { ok: false, error: "Không lưu được chương trình" };
    return { ok: true, id: saved.data.id, slug: saved.data.slug };
  }

  const slug = await nextSlug(input.title);
  const { data, error } = await supabase
    .from("programs")
    .insert({ ...payload, slug })
    .select("id, slug")
    .single();
  const saved = z.object({ id: z.uuid(), slug: z.string() }).safeParse(data);
  if (error || !saved.success) return { ok: false, error: "Không tạo được chương trình" };
  return { ok: true, id: saved.data.id, slug: saved.data.slug };
}

export async function deleteProgram(id: string): Promise<{ ok: true; slug: string } | { ok: false; error: string }> {
  const access = await requireStaffAction();
  if (!access.ok) return access;
  const supabase = await createClient();
  const { data, error } = await supabase.from("programs").delete().eq("id", id).select("slug").maybeSingle();
  const removed = z.object({ slug: z.string() }).safeParse(data);
  if (error || !removed.success) return { ok: false, error: "Không xóa được chương trình" };
  return { ok: true, slug: removed.data.slug };
}
