"use server";

import { revalidatePath } from "next/cache";

import { jobFormSchema } from "@/lib/validations/job";
import { saveJob } from "@/services/jobs";
import type { ActionResult } from "@/types/action";

export async function saveJobAction(input: unknown): Promise<ActionResult<{ id: string }>> {
  const parsed = jobFormSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ" };
  }
  const result = await saveJob(parsed.data);
  if (!result.ok) return { success: false, error: result.error };
  revalidatePath("/admin/jobs");
  revalidatePath(`/admin/jobs/${result.id}`);
  revalidatePath("/viec-lam");
  revalidatePath(`/viec-lam/${result.slug}`);
  return { success: true, data: { id: result.id } };
}
