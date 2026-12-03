import Link from "next/link";

import { site } from "@/lib/site";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-col">
      <header className="flex h-16 items-center border-b border-border/60 px-4 md:px-6">
        <Link href="/" className="font-heading text-lg font-semibold">
          {site.name}
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-12">{children}</main>
    </div>
  );
}
