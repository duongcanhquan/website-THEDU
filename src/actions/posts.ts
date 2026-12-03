"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { postFormSchema } from "@/lib/validations/post";
import { deletePost, savePost } from "@/services/posts";
import type { ActionResult } from "@/types/action";

export async function savePostAction(input: unknown): Promise<ActionResult<{ id: string }>> {
  const parsed = postFormSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ" };
  }
  const result = await savePost(parsed.data);
  if (!result.ok) return { success: false, error: result.error };
  revalidatePath("/admin/posts");
  revalidatePath(`/admin/posts/${result.id}`);
  revalidatePath("/tin-tuc");
  revalidatePath(`/tin-tuc/${result.slug}`);
  revalidatePath("/");
  return { success: true, data: { id: result.id } };
}

export async function deletePostAction(id: string): Promise<ActionResult<{ id: string }>> {
  const parsed = z.uuid().safeParse(id);
  if (!parsed.success) return { success: false, error: "Không tìm thấy bài viết" };
  const result = await deletePost(parsed.data);
  if (!result.ok) return { success: false, error: result.error };
  revalidatePath("/admin/posts");
  revalidatePath("/tin-tuc");
  revalidatePath(`/tin-tuc/${result.slug}`);
  revalidatePath("/");
  return { success: true, data: { id: parsed.data } };
}
