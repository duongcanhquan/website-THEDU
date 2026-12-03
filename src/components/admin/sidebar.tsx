"use client";

import { LogOut, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { navForRole } from "@/components/admin/nav";
import { BrandMark } from "@/components/shared/brand-mark";
import { signOut } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site } from "@/lib/site";
import type { UserSession } from "@/types/auth";
import { cn } from "cn";

const roleLabel = {
  admin: "Quản trị",
  staff: "Giáo vụ",
  user: "Học viên",
} as const;

function current(pathname: string, href: string) {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}

function NavLinks({ user, showLabels = false }: { user: UserSession; showLabels?: boolean }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Quản trị" className="flex flex-col gap-1">
      {navForRole(user.role).map((item) => {
        const active = current(pathname, item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              showLabels ? "" : "md:justify-center md:px-0 lg:justify-start lg:px-3",
              active
                ? "bg-primary text-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent",
            )}
          >
            <Icon aria-hidden="true" />
            <span className={showLabels ? undefined : "sr-only lg:not-sr-only lg:inline"}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

function AccountPanel({ user, compact = false }: { user: UserSession; compact?: boolean }) {
  return (
    <div className={cn("border-t border-border/60 p-3", compact && "px-2")}>
      <div className={cn("min-w-0", compact ? "hidden lg:block" : undefined)}>
        <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
        <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        <Badge variant={user.role === "admin" ? "default" : "secondary"} className="mt-2">
          {roleLabel[user.role]}
        </Badge>
      </div>
      <form action={signOut} className="mt-3">
        <Button
          type="submit"
          variant="outline"
          className={cn("h-11 w-full cursor-pointer", compact && "lg:w-full md:size-11 md:px-0")}
          aria-label="Đăng xuất"
        >
          <LogOut aria-hidden="true" />
          <span className={compact ? "sr-only lg:not-sr-only lg:inline" : undefined}>Đăng xuất</span>
        </Button>
      </form>
    </div>
  );
}

export function AdminSidebar({ user }: { user: UserSession }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-16 flex-col border-r border-border/60 bg-sidebar md:flex lg:w-64">
      <div className="flex h-16 items-center border-b border-border/60 px-3 lg:px-5">
        <Link href="/admin" className="flex items-center gap-2 font-heading text-base font-semibold text-foreground">
          <BrandMark className="size-8" />
          <span className="hidden lg:inline">{site.name}</span>
        </Link>
      </div>
      <div className="flex-1 p-2 lg:p-3">
        <NavLinks user={user} />
      </div>
      <AccountPanel user={user} compact />
    </aside>
  );
}

export function AdminMobileNav({ user }: { user: UserSession }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            className="size-11 cursor-pointer md:hidden"
            aria-label="Mở menu quản trị"
          />
        }
      >
        <Menu />
      </SheetTrigger>
      <SheetContent side="left" className="flex w-72 flex-col border-border/60 bg-sidebar">
        <SheetHeader>
          <SheetTitle>{site.name}</SheetTitle>
        </SheetHeader>
        <div className="flex-1 px-3">
          <NavLinks user={user} showLabels />
        </div>
        <AccountPanel user={user} />
      </SheetContent>
    </Sheet>
  );
}
