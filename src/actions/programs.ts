"use server";

import { revalidatePath } from "next/cache";

import { programFormSchema } from "@/lib/validations/program";
import { saveProgram } from "@/services/programs";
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
