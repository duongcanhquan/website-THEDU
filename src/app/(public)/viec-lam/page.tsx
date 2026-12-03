import type { Metadata } from "next";
import Link from "next/link";

import { listOpenJobs } from "@/services/jobs";

export const metadata: Metadata = {
  title: "Việc làm quốc tế",
  description: "Đơn hàng việc làm quốc tế với mức lương và điều kiện rõ ràng.",
};

export default async function JobsPage() {
  const jobs = await listOpenJobs();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6">
      <p className="text-sm font-medium text-primary">Việc làm</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Đơn hàng đang tuyển</h1>
      {jobs.length === 0 ? (
        <p className="mt-8 text-sm text-muted-foreground">Chưa có đơn hàng đang mở.</p>
      ) : (
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {jobs.map((job) => (
            <li key={job.id} className="rounded-xl border border-border/60 bg-card p-5">
              <p className="text-sm text-muted-foreground">
                {job.country} · {job.industry}
              </p>
              <h2 className="mt-2 text-xl font-semibold">
                <Link href={`/viec-lam/${job.slug}`} className="hover:text-primary">
                  {job.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm font-medium">{job.salary_range}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
