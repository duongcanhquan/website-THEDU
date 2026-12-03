"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import type { SiteBlock } from "@/types/site-content";
import { sitePages } from "@/types/site-content";
import { siteBlockFormSchema } from "@/lib/validations/site-content";
import { deleteSiteBlock, importDefaultBlocks, importPageDefaults, saveSiteBlock } from "@/services/site-content";
import type { ActionResult } from "@/types/action";

function refreshSite() {
  revalidatePath("/", "layout");
  revalidatePath("/admin/noi-dung");
}

export async function saveSiteBlockAction(input: unknown): Promise<ActionResult<{ id: string }>> {
  const parsed = siteBlockFormSchema.safeParse(input);
  if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ" };
  const result = await saveSiteBlock(parsed.data);
  if (!result.ok) return { success: false, error: result.error };
  refreshSite();
  return { success: true, data: { id: result.id } };
}

export async function deleteSiteBlockAction(id: string): Promise<ActionResult<{ id: string }>> {
  const parsed = z.uuid().safeParse(id);
  if (!parsed.success) return { success: false, error: "Không tìm thấy nội dung" };
  const result = await deleteSiteBlock(parsed.data);
  if (!result.ok) return { success: false, error: result.error };
  refreshSite();
  return { success: true, data: { id: parsed.data } };
}

export async function importPageDefaultsAction(page: string): Promise<ActionResult<{ count: number; blocks: SiteBlock[] }>> {
  const parsed = z.enum(sitePages).safeParse(page);
  if (!parsed.success) return { success: false, error: "Không tìm thấy trang" };
  const result = await importPageDefaults(parsed.data);
  if (!result.ok) return { success: false, error: result.error };
  refreshSite();
  return { success: true, data: { count: result.count, blocks: result.blocks } };
}

export async function importDefaultBlocksAction(): Promise<ActionResult<{ count: number }>> {
  const result = await importDefaultBlocks();
  if (!result.ok) return { success: false, error: result.error };
  refreshSite();
  return { success: true, data: { count: result.count } };
}
