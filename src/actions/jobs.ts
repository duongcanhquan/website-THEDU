"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { jobFormSchema } from "@/lib/validations/job";
import { deleteJob, saveJob } from "@/services/jobs";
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

export async function deleteJobAction(id: string): Promise<ActionResult<{ id: string }>> {
  const parsed = z.uuid().safeParse(id);
  if (!parsed.success) return { success: false, error: "Không tìm thấy đơn hàng" };
  const result = await deleteJob(parsed.data);
  if (!result.ok) return { success: false, error: result.error };
  revalidatePath("/admin/jobs");
  revalidatePath("/viec-lam");
  revalidatePath(`/viec-lam/${result.slug}`);
  return { success: true, data: { id: parsed.data } };
}
