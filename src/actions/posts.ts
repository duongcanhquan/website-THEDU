"use server";

import { revalidatePath } from "next/cache";

import { postFormSchema } from "@/lib/validations/post";
import { savePost } from "@/services/posts";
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
  revalidatePath("/cam-nang");
  revalidatePath(`/cam-nang/${result.slug}`);
  return { success: true, data: { id: result.id } };
}
