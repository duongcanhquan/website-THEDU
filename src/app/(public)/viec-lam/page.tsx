import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageBanner } from "@/components/public/page-banner";
import { photoForPlace, photos } from "@/components/public/photos";
import { listOpenJobs } from "@/services/jobs";

export const metadata: Metadata = {
  title: "Lao động Đài Loan",
  description: "Đơn lao động tại Đài Loan với mức lương và điều kiện rõ ràng.",
};

export default async function JobsPage() {
  const jobs = await listOpenJobs();

  return (
    <main className="page-shell py-3 sm:py-4">
      <PageBanner
        kicker="Lao động Đài Loan"
        title="Đơn đang tuyển"
        image={photos.work}
        alt="Kỹ thuật viên trong xưởng"
        slides={[
          { src: photos.work, alt: "Kỹ thuật viên trong xưởng", label: "Xưởng" },
          { src: photos.care, alt: "Môi trường chăm sóc", label: "Chăm sóc" },
          { src: photos.intern, alt: "Nhóm làm việc", label: "Doanh nghiệp" },
          { src: photos.skyline, alt: "Đài Bắc 101", label: "Đài Bắc" },
        ]}
      />
      {jobs.length === 0 ? (
        <p className="glass mt-6 rounded-3xl px-5 py-4 text-sm text-muted-foreground">Chưa có đơn hàng đang mở.</p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {jobs.map((job) => (
            <li key={job.id}>
              <Link
                href={`/viec-lam/${job.slug}`}
                className="group block overflow-hidden rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <div className="relative">
                  <Image
                    src={job.thumbnail_url || photoForPlace(`${job.country} ${job.industry}`)}
                    alt={job.title}
                    width={1200}
                    height={800}
                    className="banner-drift aspect-[16/10] w-full object-cover"
                  />
                  <div className="absolute inset-x-3 bottom-3">
                    <div className="glass rounded-2xl px-4 py-3">
                      <p className="text-xs font-medium text-primary">
                        {job.country} · {job.industry}
                      </p>
                      <h2 className="text-lg font-semibold text-foreground">{job.title}</h2>
                      <p className="text-sm text-foreground">{job.salary_range}</p>
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
