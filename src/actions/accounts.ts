"use server";

import { revalidatePath } from "next/cache";

import { updateAccountRole } from "@/services/accounts";
import { updateRoleSchema } from "@/lib/validations/auth";
import type { ActionResult } from "@/types/action";

export async function changeAccountRole(input: unknown): Promise<ActionResult<null>> {
  const parsed = updateRoleSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: "Vai trò không hợp lệ" };
  }

  const result = await updateAccountRole(parsed.data.userId, parsed.data.role);
  if (!result.ok) return { success: false, error: result.error };

  revalidatePath("/users");
  return { success: true, data: null };
}
