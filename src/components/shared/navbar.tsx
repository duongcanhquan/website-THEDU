"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site } from "@/lib/site";
import { cn } from "cn";

const links = [
  { href: "/", label: "Trang chủ" },
  { href: "/du-hoc", label: "Du học" },
  { href: "/viec-lam", label: "Việc làm" },
  { href: "/cam-nang", label: "Cẩm nang" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
];

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 md:px-6">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                className="size-11 cursor-pointer md:hidden"
                aria-label="Mở menu"
              />
            }
          >
            <Menu />
          </SheetTrigger>
          <SheetContent side="left" className="w-72 max-w-[85vw] border-border/60">
            <SheetHeader>
              <SheetTitle>{site.name}</SheetTitle>
            </SheetHeader>
            <nav aria-label="Menu di động" className="flex flex-col gap-1 px-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                  className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/admin"
                className={cn(buttonVariants({ variant: "default" }), "mt-3 h-11 px-4")}
              >
                Quản trị
              </Link>
            </nav>
          </SheetContent>
        </Sheet>

        <Link href="/" className="truncate font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg">
          {site.name}
        </Link>

        <nav aria-label="Chính" className="ms-6 hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const current = isCurrent(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center rounded-lg px-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  current ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="ms-auto flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/admin"
            className={cn(buttonVariants({ variant: "default" }), "hidden h-11 px-4 md:inline-flex")}
          >
            Quản trị
          </Link>
        </div>
      </div>
    </header>
  );
}
