"use client";

import { usePathname } from "next/navigation";

import { AdminMobileNav } from "@/components/admin/sidebar";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import type { UserSession } from "@/types/auth";

const titles: { href: string; label: string }[] = [
  { href: "/admin/programs", label: "Chương trình" },
  { href: "/admin/jobs", label: "Việc làm" },
  { href: "/admin/posts", label: "Tin tức" },
  { href: "/admin/lien-he", label: "Liên hệ" },
  { href: "/admin/bai-viet", label: "Bài viết" },
  { href: "/admin/cai-dat", label: "Cài đặt" },
  { href: "/users", label: "Nhân sự" },
  { href: "/admin", label: "Tổng quan" },
];

export function AdminHeader({ user }: { user: UserSession }) {
  const pathname = usePathname();
  const title = titles.find((item) => (item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href)))?.label ?? "Quản trị";

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border/60 bg-background/95 px-4 backdrop-blur-sm md:px-6">
      <AdminMobileNav user={user} />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">Quản trị</p>
        <h1 className="truncate text-base font-semibold text-foreground">{title}</h1>
      </div>
      <div className="ms-auto">
        <ThemeToggle />
      </div>
    </header>
  );
}
