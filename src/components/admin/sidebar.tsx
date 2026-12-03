"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { adminNav } from "@/components/admin/nav";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site } from "@/lib/site";
import { cn } from "cn";

function current(pathname: string, href: string) {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}

function NavLinks({ showLabels = false }: { showLabels?: boolean }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Quản trị" className="flex flex-col gap-1">
      {adminNav.map((item) => {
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

export function AdminSidebar() {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-16 flex-col border-r border-border/60 bg-sidebar md:flex lg:w-64">
        <div className="flex h-16 items-center border-b border-border/60 px-3 lg:px-5">
          <Link href="/admin" className="font-heading text-base font-semibold text-foreground">
            <span className="lg:hidden">TH</span>
            <span className="hidden lg:inline">{site.name}</span>
          </Link>
        </div>
        <div className="flex-1 p-2 lg:p-3">
          <NavLinks />
        </div>
      </aside>
    </>
  );
}

export function AdminMobileNav() {
  return (
    <Sheet>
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
      <SheetContent side="left" className="w-72 border-border/60 bg-sidebar">
        <SheetHeader>
          <SheetTitle>{site.name}</SheetTitle>
        </SheetHeader>
        <div className="px-3">
          <NavLinks showLabels />
        </div>
      </SheetContent>
    </Sheet>
  );
}
