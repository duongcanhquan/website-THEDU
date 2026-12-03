import Link from "next/link";

import { site } from "@/lib/site";

const links = [
  { href: "/dai-loan", label: "Đài Loan" },
  { href: "/du-hoc", label: "Du học" },
  { href: "/thuc-tap", label: "Thực tập" },
  { href: "/viec-lam", label: "Lao động" },
  { href: "/cam-nang", label: "Cẩm nang" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/admin", label: "Quản trị" },
];

export function Footer() {
  return (
    <footer className="page-shell mt-auto pt-2 pb-4">
      <div className="glass flex w-full flex-col gap-4 rounded-[1.5rem] px-4 py-5 sm:rounded-[1.75rem] sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-heading text-base font-semibold text-foreground">{site.name}</p>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">{site.description}</p>
        </div>
        <nav aria-label="Liên kết chân trang" className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center rounded-lg text-sm text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
