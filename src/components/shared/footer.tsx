import Link from "next/link";

import { site } from "@/lib/site";
import { blocksFor } from "@/lib/site-defaults";
import { listPublicBlocks } from "@/services/site-content";

const links = [
  { href: "/dai-loan", label: "Đài Loan" },
  { href: "/du-hoc", label: "Du học" },
  { href: "/thuc-tap", label: "Thực tập" },
  { href: "/viec-lam", label: "Lao động" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/lien-he", label: "Liên hệ" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
];

export async function Footer() {
  const contact = blocksFor(await listPublicBlocks("site"), "site", "contact")[0];

  return (
    <footer className="page-shell mt-auto pt-2 pb-4">
      <div className="glass flex w-full flex-col gap-4 rounded-[1.5rem] px-4 py-5 sm:rounded-[1.75rem] sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-heading text-base font-semibold text-foreground">{contact?.title || site.name}</p>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">{contact?.body || site.description}</p>
          {contact?.kicker ? <p className="mt-1 text-sm text-foreground">{contact.kicker}</p> : null}
          {contact?.href ? (
            <a className="mt-1 inline-flex min-h-11 items-center text-sm text-primary" href={`mailto:${contact.href}`}>
              {contact.href}
            </a>
          ) : null}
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
