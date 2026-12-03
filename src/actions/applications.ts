"use server";

import { revalidatePath } from "next/cache";

import { updateApplicationStatus, submitApplication } from "@/services/applications";
import type { ActionResult } from "@/types/action";
import { applicationFormSchema, applicationStatuses } from "@/lib/validations/application";
import { z } from "zod";

export async function submitApplicationAction(input: unknown): Promise<ActionResult<{ received: true }>> {
  const parsed = applicationFormSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ" };
  }
  const result = await submitApplication(parsed.data);
  if (!result.ok) return { success: false, error: result.error };
  revalidatePath("/admin/lien-he");
  return { success: true, data: { received: true } };
}

export async function updateApplicationStatusAction(formData: FormData): Promise<void> {
  const parsed = z
    .object({
      id: z.uuid(),
      status: z.enum(applicationStatuses),
    })
    .safeParse({
      id: formData.get("id"),
      status: formData.get("status"),
    });
  if (!parsed.success) return;
  const result = await updateApplicationStatus(parsed.data.id, parsed.data.status);
  if (!result.ok) return;
  revalidatePath("/admin/lien-he");
}
