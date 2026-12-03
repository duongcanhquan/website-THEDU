import type { Metadata } from "next";
import Link from "next/link";

import { listPublishedPrograms } from "@/services/programs";

export const metadata: Metadata = {
  title: "Du học và đào tạo",
  description: "Chương trình du học, đào tạo nghề và ngoại ngữ đang tuyển sinh.",
};

export default async function ProgramsPage() {
  const programs = await listPublishedPrograms();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6">
      <p className="text-sm font-medium text-primary">Du học & Đào tạo</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Chương trình đang mở</h1>
      {programs.length === 0 ? (
        <p className="mt-8 text-sm text-muted-foreground">Chưa có chương trình xuất bản.</p>
      ) : (
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {programs.map((program) => (
            <li key={program.id} className="rounded-xl border border-border/60 bg-card p-5">
              <p className="text-sm text-muted-foreground">{program.country}</p>
              <h2 className="mt-2 text-xl font-semibold">
                <Link href={`/du-hoc/${program.slug}`} className="hover:text-primary">
                  {program.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{program.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
