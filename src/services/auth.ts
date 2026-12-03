import { redirect } from "next/navigation";

import { isStaffRole } from "@/lib/auth/role";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { profileSchema } from "@/lib/validations/profile";
import type { UserSession } from "@/types/auth";

function toSession(row: {
  id: string;
  full_name: string;
  email: string;
  role: UserSession["role"];
}): UserSession {
  const name = row.full_name.trim();
  return {
    id: row.id,
    email: row.email,
    name: name.length > 0 ? name : row.email || "Người dùng",
    role: row.role,
  };
}

export async function getCurrentUser(): Promise<UserSession | null> {
  if (!isSupabaseConfigured()) return null;

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, email, role, created_at")
    .eq("id", data.user.id)
    .maybeSingle();

  const parsed = profileSchema.safeParse(profile);
  if (!parsed.success) return null;
  return toSession(parsed.data);
}

export async function requireStaff(): Promise<UserSession> {
  if (!isSupabaseConfigured()) redirect("/login");

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, email, role, created_at")
    .eq("id", data.user.id)
    .maybeSingle();

  const parsed = profileSchema.safeParse(profile);
  if (!parsed.success || !isStaffRole(parsed.data.role)) {
    redirect("/?notice=forbidden");
  }

  return toSession(parsed.data);
}

export async function requireStaffAction(): Promise<
  { ok: true; user: UserSession } | { ok: false; error: string }
> {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: "Chưa cấu hình Supabase" };
  }
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Phiên đăng nhập đã hết. Đăng nhập lại." };
  if (!isStaffRole(user.role)) return { ok: false, error: "Bạn không có quyền lưu nội dung" };
  return { ok: true, user };
}

export async function requireAdmin(): Promise<UserSession> {
  const user = await requireStaff();
  if (user.role !== "admin") redirect("/admin");
  return user;
}
