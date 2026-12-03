import { z } from "zod";

import { isAllowedImageUrl } from "@/lib/image-hosts";
import { richTextIsEmpty, sanitizeRichText } from "@/lib/html";
import { slugify } from "@/lib/slug";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { postSchema, type PostFormInput, type PostRecord } from "@/lib/validations/post";
import { requireStaff, requireStaffAction } from "@/services/auth";

const postRowSchema = postSchema.extend({
  thumbnail_url: z.string().nullable(),
});

function toPost(row: unknown): PostRecord | null {
  const parsed = postRowSchema.safeParse(row);
  if (!parsed.success) return null;
  return { ...parsed.data, thumbnail_url: parsed.data.thumbnail_url ?? "" };
}

function toPosts(rows: unknown): PostRecord[] {
  if (!Array.isArray(rows)) return [];
  return rows.flatMap((row) => {
    const post = toPost(row);
    return post ? [post] : [];
  });
}

const columns = "id, title, slug, excerpt, content, thumbnail_url, status, published_at, created_at";

export async function listPublishedPosts(): Promise<PostRecord[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select(columns)
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (error || !data) return [];
  return toPosts(data);
}

export async function getPublishedPost(slug: string): Promise<PostRecord | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select(columns)
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error || !data) return null;
  return toPost(data);
}

export async function listAdminPosts(): Promise<PostRecord[]> {
  await requireStaff();
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data, error } = await supabase.from("posts").select(columns).order("created_at", { ascending: false });
  if (error || !data) return [];
  return toPosts(data);
}

export async function getPost(id: string): Promise<PostRecord | null> {
  await requireStaff();
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.from("posts").select(columns).eq("id", id).maybeSingle();
  if (error || !data) return null;
  return toPost(data);
}

async function nextSlug(title: string): Promise<string> {
  const supabase = await createClient();
  const root = slugify(title);
  for (let index = 0; index < 20; index += 1) {
    const candidate = index === 0 ? root : `${root}-${index + 1}`;
    const { data } = await supabase.from("posts").select("id").eq("slug", candidate).maybeSingle();
    if (!data) return candidate;
  }
  return `${root}-${crypto.randomUUID().slice(0, 8)}`;
}

export async function savePost(
  input: PostFormInput,
): Promise<{ ok: true; id: string; slug: string } | { ok: false; error: string }> {
  const access = await requireStaffAction();
  if (!access.ok) return access;
  if (input.thumbnail_url && !isAllowedImageUrl(input.thumbnail_url)) {
    return { ok: false, error: "Ảnh phải nằm trên Unsplash hoặc Cloudflare R2 của dự án" };
  }
  const content = sanitizeRichText(input.content);
  if (richTextIsEmpty(content)) return { ok: false, error: "Nội dung không được để trống" };

  const supabase = await createClient();
  let publishedAt: string | null = null;
  if (input.id) {
    const { data } = await supabase.from("posts").select("published_at").eq("id", input.id).maybeSingle();
    const current = z.object({ published_at: z.string().nullable() }).safeParse(data);
    publishedAt = current.success ? current.data.published_at : null;
  }
  if (input.status === "published" && !publishedAt) publishedAt = new Date().toISOString();

  const payload = {
    title: input.title,
    excerpt: input.excerpt,
    thumbnail_url: input.thumbnail_url || null,
    content,
    status: input.status,
    published_at: publishedAt,
  };

  if (input.id) {
    const { data, error } = await supabase
      .from("posts")
      .update(payload)
      .eq("id", input.id)
      .select("id, slug")
      .maybeSingle();
    const saved = z.object({ id: z.uuid(), slug: z.string() }).safeParse(data);
    if (error || !saved.success) return { ok: false, error: "Không lưu được bài viết" };
    return { ok: true, id: saved.data.id, slug: saved.data.slug };
  }

  const slug = await nextSlug(input.title);
  const { data, error } = await supabase.from("posts").insert({ ...payload, slug }).select("id, slug").single();
  const saved = z.object({ id: z.uuid(), slug: z.string() }).safeParse(data);
  if (error || !saved.success) return { ok: false, error: "Không tạo được bài viết" };
  return { ok: true, id: saved.data.id, slug: saved.data.slug };
}
