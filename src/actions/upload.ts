"use server";

import { z } from "zod";

import { createWebpUploadUrl } from "@/services/storage";
import type { ActionResult } from "@/types/action";

const uploadSchema = z.object({
  contentType: z.literal("image/webp"),
  size: z.number().int().positive().max(250 * 1024),
});

export async function createContentImageUpload(
  input: unknown,
): Promise<ActionResult<{ uploadUrl: string; publicUrl: string; storageKey: string }>> {
  const parsed = uploadSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: "Ảnh phải là WebP và nhỏ hơn 250 KB" };
  }

  const result = await createWebpUploadUrl(parsed.data.size);
  if (!result.ok) return { success: false, error: result.error };
  return {
    success: true,
    data: { uploadUrl: result.uploadUrl, publicUrl: result.publicUrl, storageKey: result.storageKey },
  };
}
