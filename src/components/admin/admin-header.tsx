"use client";

import { usePathname } from "next/navigation";

import { signOut } from "@/actions/auth";
import { AdminMobileNav } from "@/components/admin/sidebar";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { UserSession } from "@/types/auth";

const roleLabel = {
  admin: "Quản trị",
  staff: "Giáo vụ",
  student: "Học viên",
} as const;

const titles: Record<string, string> = {
  "/admin": "Tổng quan",
  "/admin/bai-viet": "Bài viết",
  "/admin/cai-dat": "Cài đặt",
};

export function AdminHeader({ user }: { user: UserSession }) {
  const pathname = usePathname();
  const title = titles[pathname] ?? "Quản trị";
  const initials = user.name.slice(0, 2).toUpperCase();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border/60 bg-background/95 px-4 backdrop-blur-sm md:px-6">
      <AdminMobileNav />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">Quản trị</p>
        <h1 className="truncate text-base font-semibold text-foreground">{title}</h1>
      </div>
      <div className="ms-auto flex items-center gap-2">
        <ThemeToggle />
        <div className="hidden items-center gap-2 sm:flex">
          <Avatar>
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="leading-tight">
            <p className="text-sm font-medium text-foreground">{user.name}</p>
            <p className="text-xs text-muted-foreground">{roleLabel[user.role]}</p>
          </div>
        </div>
        <form action={signOut}>
          <Button type="submit" variant="outline" className="h-11 cursor-pointer">
            Đăng xuất
          </Button>
        </form>
      </div>
    </header>
  );
}
