import { z } from "zod";

import { isAllowedImageUrl } from "@/lib/image-hosts";
import { richTextIsEmpty, sanitizeRichText } from "@/lib/html";
import { slugify } from "@/lib/slug";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { jobSchema, type JobFormInput, type JobRecord } from "@/lib/validations/job";
import { requireStaff, requireStaffAction } from "@/services/auth";

const jobRowSchema = jobSchema.extend({
  thumbnail_url: z.string().nullable(),
  deadline: z.string().nullable(),
});

function toJob(row: unknown): JobRecord | null {
  const parsed = jobRowSchema.safeParse(row);
  if (!parsed.success) return null;
  return {
    ...parsed.data,
    thumbnail_url: parsed.data.thumbnail_url ?? "",
    deadline: parsed.data.deadline ? parsed.data.deadline.slice(0, 10) : "",
  };
}

function toJobs(rows: unknown): JobRecord[] {
  if (!Array.isArray(rows)) return [];
  return rows.flatMap((row) => {
    const job = toJob(row);
    return job ? [job] : [];
  });
}

const columns =
  "id, title, slug, country, industry, salary_range, requirements, benefits, thumbnail_url, deadline, slots, status, content, created_at";

export async function listOpenJobs(): Promise<JobRecord[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("jobs")
    .select(columns)
    .eq("status", "open")
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return toJobs(data);
}

export async function getOpenJob(slug: string): Promise<JobRecord | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("jobs")
    .select(columns)
    .eq("slug", slug)
    .eq("status", "open")
    .maybeSingle();
  if (error || !data) return null;
  return toJob(data);
}

export async function listAdminJobs(): Promise<JobRecord[]> {
  await requireStaff();
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data, error } = await supabase.from("jobs").select(columns).order("created_at", { ascending: false });
  if (error || !data) return [];
  return toJobs(data);
}

export async function getJob(id: string): Promise<JobRecord | null> {
  await requireStaff();
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.from("jobs").select(columns).eq("id", id).maybeSingle();
  if (error || !data) return null;
  return toJob(data);
}

async function nextSlug(title: string): Promise<string> {
  const supabase = await createClient();
  const root = slugify(title);
  for (let index = 0; index < 20; index += 1) {
    const candidate = index === 0 ? root : `${root}-${index + 1}`;
    const { data } = await supabase.from("jobs").select("id").eq("slug", candidate).maybeSingle();
    if (!data) return candidate;
  }
  return `${root}-${crypto.randomUUID().slice(0, 8)}`;
}

export async function saveJob(
  input: JobFormInput,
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
    country: input.country,
    industry: input.industry,
    salary_range: input.salary_range,
    requirements: input.requirements,
    benefits: input.benefits,
    thumbnail_url: input.thumbnail_url || null,
    deadline: input.deadline || null,
    slots: input.slots,
    content,
    status: input.status,
  };

  if (input.id) {
    const { data, error } = await supabase
      .from("jobs")
      .update(payload)
      .eq("id", input.id)
      .select("id, slug")
      .maybeSingle();
    const saved = z.object({ id: z.uuid(), slug: z.string() }).safeParse(data);
    if (error || !saved.success) return { ok: false, error: "Không lưu được đơn hàng" };
    return { ok: true, id: saved.data.id, slug: saved.data.slug };
  }

  const slug = await nextSlug(input.title);
  const { data, error } = await supabase.from("jobs").insert({ ...payload, slug }).select("id, slug").single();
  const saved = z.object({ id: z.uuid(), slug: z.string() }).safeParse(data);
  if (error || !saved.success) return { ok: false, error: "Không tạo được đơn hàng" };
  return { ok: true, id: saved.data.id, slug: saved.data.slug };
}

export async function deleteJob(id: string): Promise<{ ok: true; slug: string } | { ok: false; error: string }> {
  const access = await requireStaffAction();
  if (!access.ok) return access;
  const supabase = await createClient();
  const { data, error } = await supabase.from("jobs").delete().eq("id", id).select("slug").maybeSingle();
  const removed = z.object({ slug: z.string() }).safeParse(data);
  if (error || !removed.success) return { ok: false, error: "Không xóa được đơn hàng" };
  return { ok: true, slug: removed.data.slug };
}
