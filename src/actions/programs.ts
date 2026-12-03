"use server";

import { revalidatePath } from "next/cache";

import { z } from "zod";

import { programFormSchema } from "@/lib/validations/program";
import { deleteProgram, saveProgram } from "@/services/programs";
import type { ActionResult } from "@/types/action";

export async function saveProgramAction(
  input: unknown,
): Promise<ActionResult<{ id: string }>> {
  const parsed = programFormSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ" };
  }
  const result = await saveProgram(parsed.data);
  if (!result.ok) return { success: false, error: result.error };
  revalidatePath("/admin/programs");
  revalidatePath(`/admin/programs/${result.id}`);
  revalidatePath("/du-hoc");
  revalidatePath(`/du-hoc/${result.slug}`);
  return { success: true, data: { id: result.id } };
}

export async function deleteProgramAction(id: string): Promise<ActionResult<{ id: string }>> {
  const parsed = z.uuid().safeParse(id);
  if (!parsed.success) return { success: false, error: "Không tìm thấy chương trình" };
  const result = await deleteProgram(parsed.data);
  if (!result.ok) return { success: false, error: result.error };
  revalidatePath("/admin/programs");
  revalidatePath("/du-hoc");
  revalidatePath(`/du-hoc/${result.slug}`);
  return { success: true, data: { id: parsed.data } };
}
