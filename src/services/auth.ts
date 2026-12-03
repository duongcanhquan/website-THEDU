import { redirect } from "next/navigation";

import { isStaffRole, readDisplayName, readRole } from "@/lib/auth/role";
import { allowDevAdminPreview, isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import type { UserSession } from "@/types/auth";

const devSession: UserSession = {
  id: "dev-admin",
  email: "admin@local.dev",
  name: "Quản trị viên",
  role: "admin",
};

export async function getCurrentUser(): Promise<UserSession | null> {
  if (allowDevAdminPreview()) return devSession;
  if (!isSupabaseConfigured()) return null;

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const user = data.user;
  if (!user) return null;

  const role = readRole(user);
  if (!role) return null;

  return {
    id: user.id,
    email: user.email ?? "",
    name: readDisplayName(user, user.email ?? ""),
    role,
  };
}

export async function requireStaff(): Promise<UserSession> {
  const user = await getCurrentUser();
  if (!user || !isStaffRole(user.role)) {
    redirect("/dang-nhap");
  }
  return user;
}
