import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import {
  applicationSchema,
  type ApplicationFormInput,
  type ApplicationRecord,
} from "@/lib/validations/application";
import { requireStaff, requireStaffAction } from "@/services/auth";

function toApplication(row: unknown): ApplicationRecord | null {
  const parsed = applicationSchema.safeParse(row);
  return parsed.success ? parsed.data : null;
}

export async function submitApplication(
  input: ApplicationFormInput,
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!isSupabaseConfigured()) return { ok: false, error: "Chưa cấu hình hệ thống ghi nhận" };
  const supabase = await createClient();
  const { error } = await supabase.from("applications").insert({
    full_name: input.fullName,
    phone: input.phone,
    email: input.email,
    target_type: "general",
    target_id: null,
    education_level: input.track,
    note: input.note,
    status: "new",
  });
  if (error) return { ok: false, error: "Chưa ghi nhận được hồ sơ. Thử lại." };
  return { ok: true };
}

export async function listApplications(): Promise<ApplicationRecord[]> {
  await requireStaff();
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("applications")
    .select("id, full_name, phone, email, education_level, note, status, created_at")
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data.flatMap((row) => {
    const item = toApplication(row);
    return item ? [item] : [];
  });
}

export async function updateApplicationStatus(
  id: string,
  status: ApplicationRecord["status"],
): Promise<{ ok: true } | { ok: false; error: string }> {
  const staff = await requireStaffAction();
  if (!staff.ok) return staff;
  const supabase = await createClient();
  const { error } = await supabase.from("applications").update({ status }).eq("id", id);
  if (error) return { ok: false, error: "Chưa cập nhật được trạng thái" };
  return { ok: true };
}
