import { isAllowedImageUrl } from "@/lib/image-hosts";
import { defaultBlocks } from "@/lib/site-defaults";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { siteBlockFormSchema, siteBlockSchema, type SiteBlockFormInput } from "@/lib/validations/site-content";
import { requireStaff, requireStaffAction } from "@/services/auth";
import type { SiteBlock, SitePage, SiteSlot } from "@/types/site-content";

const columns = "id, page, slot, kicker, title, body, image_url, image_alt, href, sort_order";

const visualSlots: SiteSlot[] = ["hero", "strip", "door", "place", "beat", "banner", "card"];

function toBlocks(rows: unknown): SiteBlock[] {
  if (!Array.isArray(rows)) return [];
  return rows.flatMap((row) => {
    const parsed = siteBlockSchema.safeParse(row);
    return parsed.success ? [parsed.data] : [];
  });
}

export async function listPublicBlocks(page: SitePage): Promise<SiteBlock[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("site_blocks")
    .select(columns)
    .eq("page", page)
    .order("sort_order", { ascending: true });
  if (error || !data) return [];
  return toBlocks(data);
}

export async function listAdminBlocks(): Promise<SiteBlock[]> {
  await requireStaff();
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data, error } = await supabase.from("site_blocks").select(columns).order("sort_order", { ascending: true });
  if (error || !data) return [];
  return toBlocks(data);
}

function checkBlock(input: SiteBlockFormInput): string | null {
  if (visualSlots.includes(input.slot)) {
    if (!input.image_url || !isAllowedImageUrl(input.image_url)) {
      return "Ảnh phải nằm trên Unsplash hoặc Cloudflare R2 của dự án";
    }
    if (!input.image_alt) return "Nhập mô tả ảnh";
  }
  if (input.slot === "door" && !input.href.startsWith("/")) return "Hướng cần đường dẫn nội bộ, ví dụ /du-hoc";
  if (input.slot === "beat" && !input.body) return "Nhập nội dung câu chuyện";
  if (input.slot === "contact" && input.href && !input.href.includes("@")) return "Email chân trang chưa đúng";
  return null;
}

export async function saveSiteBlock(
  input: SiteBlockFormInput,
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const access = await requireStaffAction();
  if (!access.ok) return access;
  const invalid = checkBlock(input);
  if (invalid) return { ok: false, error: invalid };

  const supabase = await createClient();
  const payload = {
    page: input.page,
    slot: input.slot,
    kicker: input.kicker,
    title: input.title,
    body: input.body,
    image_url: input.image_url,
    image_alt: input.image_alt,
    href: input.href,
    sort_order: input.sort_order,
  };

  if (input.id) {
    const { data, error } = await supabase.from("site_blocks").update(payload).eq("id", input.id).select("id").maybeSingle();
    const saved = siteBlockSchema.pick({ id: true }).safeParse(data);
    if (error || !saved.success) return { ok: false, error: "Không lưu được nội dung" };
    return { ok: true, id: saved.data.id };
  }

  const { data, error } = await supabase.from("site_blocks").insert(payload).select("id").single();
  const saved = siteBlockSchema.pick({ id: true }).safeParse(data);
  if (error || !saved.success) return { ok: false, error: "Không tạo được nội dung. Hãy chạy migration 004 trên Supabase." };
  return { ok: true, id: saved.data.id };
}

export async function deleteSiteBlock(id: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const access = await requireStaffAction();
  if (!access.ok) return access;
  const supabase = await createClient();
  const { error } = await supabase.from("site_blocks").delete().eq("id", id);
  if (error) return { ok: false, error: "Không xóa được nội dung" };
  return { ok: true };
}

export async function importPageDefaults(page: SitePage): Promise<{ ok: true; count: number; blocks: SiteBlock[] } | { ok: false; error: string }> {
  const access = await requireStaffAction();
  if (!access.ok) return access;
  const supabase = await createClient();
  const { count, error: countError } = await supabase.from("site_blocks").select("id", { count: "exact", head: true }).eq("page", page);
  if (countError) return { ok: false, error: "Chưa có bảng nội dung. Hãy chạy migration 004 trên Supabase." };
  if ((count ?? 0) > 0) return { ok: false, error: "Trang này đã có nội dung. Sửa hoặc thêm từng mục." };
  const rows = defaultBlocks
    .filter((block) => block.page === page)
    .map((block) => ({
      page: block.page,
      slot: block.slot,
      kicker: block.kicker,
      title: block.title,
      body: block.body,
      image_url: block.image_url,
      image_alt: block.image_alt,
      href: block.href,
      sort_order: block.sort_order,
    }));
  const { data, error } = await supabase.from("site_blocks").insert(rows).select(columns);
  const blocks = toBlocks(data);
  if (error || blocks.length !== rows.length) return { ok: false, error: "Không nạp được nội dung trang này" };
  return { ok: true, count: blocks.length, blocks };
}

export async function importDefaultBlocks(): Promise<{ ok: true; count: number } | { ok: false; error: string }> {
  const access = await requireStaffAction();
  if (!access.ok) return access;
  const supabase = await createClient();
  const { count, error: countError } = await supabase.from("site_blocks").select("id", { count: "exact", head: true });
  if (countError) return { ok: false, error: "Chưa có bảng nội dung. Hãy chạy migration 004 trên Supabase." };
  if ((count ?? 0) > 0) return { ok: false, error: "Đã có nội dung. Sửa hoặc thêm từng mục." };

  const rows = defaultBlocks.map((block) => ({
    page: block.page,
    slot: block.slot,
    kicker: block.kicker,
    title: block.title,
    body: block.body,
    image_url: block.image_url,
    image_alt: block.image_alt,
    href: block.href,
    sort_order: block.sort_order,
  }));
  const { error } = await supabase.from("site_blocks").insert(rows);
  if (error) return { ok: false, error: "Không nạp được nội dung hiện tại" };
  return { ok: true, count: rows.length };
}
