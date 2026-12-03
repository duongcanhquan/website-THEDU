import { Briefcase, GraduationCap, LayoutDashboard, Library, Settings, Users, type LucideIcon } from "lucide-react";

import type { Role } from "@/types/auth";

export type AdminNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  adminOnly?: boolean;
};

export const adminNav: AdminNavItem[] = [
  { href: "/admin", label: "Tổng quan", icon: LayoutDashboard },
  { href: "/admin/programs", label: "Chương trình", icon: GraduationCap },
  { href: "/admin/jobs", label: "Việc làm", icon: Briefcase },
  { href: "/admin/posts", label: "Cẩm nang", icon: Library },
  { href: "/users", label: "Nhân sự", icon: Users, adminOnly: true },
  { href: "/admin/cai-dat", label: "Cài đặt", icon: Settings },
];

export function navForRole(role: Role): AdminNavItem[] {
  return adminNav.filter((item) => !item.adminOnly || role === "admin");
}
