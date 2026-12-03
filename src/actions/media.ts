"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { mediaFormSchema } from "@/lib/validations/site-content";
import { deleteMedia, registerMedia } from "@/services/media";
import type { ActionResult } from "@/types/action";

export async function registerMediaAction(input: unknown): Promise<ActionResult<{ id: string }>> {
  const parsed = mediaFormSchema.safeParse(input);
  if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message ?? "Ảnh không hợp lệ" };
  const result = await registerMedia(parsed.data);
  if (!result.ok) return { success: false, error: result.error };
  revalidatePath("/admin/thu-vien");
  return { success: true, data: { id: result.id } };
}

export async function deleteMediaAction(id: string): Promise<ActionResult<{ id: string }>> {
  const parsed = z.uuid().safeParse(id);
  if (!parsed.success) return { success: false, error: "Không tìm thấy ảnh" };
  const result = await deleteMedia(parsed.data);
  if (!result.ok) return { success: false, error: result.error };
  revalidatePath("/admin/thu-vien");
  revalidatePath("/admin/noi-dung");
  return { success: true, data: { id: parsed.data } };
}
