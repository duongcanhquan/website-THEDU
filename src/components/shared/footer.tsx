import Image from "next/image";
import Link from "next/link";

import { site } from "@/lib/site";

const links = [
  { href: "/dai-loan", label: "Đài Loan" },
  { href: "/du-hoc", label: "Du học" },
  { href: "/thuc-tap", label: "Thực tập" },
  { href: "/viec-lam", label: "Lao động" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/lien-he", label: "Liên hệ" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
];

export function Footer() {
  return (
    <footer className="page-shell mt-auto pt-2 pb-4">
      <div className="glass flex w-full flex-col gap-6 rounded-[1.5rem] px-4 py-5 sm:rounded-[1.75rem] sm:px-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-md">
          <Image src="/brand/logo.png" alt={site.name} width={280} height={180} className="h-20 w-auto" />
          <p className="mt-3 text-sm text-muted-foreground">{site.description}</p>
          <address className="mt-3 flex flex-col gap-1 text-sm text-foreground not-italic">
            <span>{site.address}</span>
            <a className="inline-flex min-h-11 items-center hover:underline" href={site.phoneHref}>
              {site.phone}
            </a>
            <a className="inline-flex min-h-11 items-center hover:underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a className="inline-flex min-h-11 items-center hover:underline" href={site.website}>
              {site.websiteLabel}
            </a>
          </address>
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
