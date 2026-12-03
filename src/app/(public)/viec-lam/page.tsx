import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PathScreen } from "@/components/public/path-screen";
import { photoForPlace } from "@/components/public/photos";
import { blocksFor } from "@/lib/site-defaults";
import { stepsFromBlocks } from "@/lib/path-stories";
import { listPublicBlocks } from "@/services/site-content";
import { listOpenJobs } from "@/services/jobs";
import { Banknote, CalendarCheck, HardHat } from "lucide-react";

export const metadata: Metadata = {
  title: "Lao động Đài Loan",
  description: "Hợp đồng ghi lương, giờ làm, bảo hiểm, chỗ ở, thời hạn và ngày về, rồi từng nhóm việc.",
};

export default async function JobsPage() {
  const [jobs, blocks] = await Promise.all([listOpenJobs(), listPublicBlocks("viec-lam")]);
  const heading = blocksFor(blocks, "viec-lam", "heading")[0];

  return (
    <main className="page-shell flex flex-col gap-8 py-3 sm:py-4">
      <PathScreen
        wash="path-work"
        kicker={heading?.kicker || "Lao động"}
        title={heading?.title || "Đi làm khi giấy đã ghi lương, ca, chỗ ở và ngày về"}
        cards={blocksFor(blocks, "viec-lam", "card")}
        steps={stepsFromBlocks(blocksFor(blocks, "viec-lam", "beat"))}
        icons={[Banknote, HardHat, CalendarCheck]}
      />
      {jobs.length === 0 ? (
        <p className="glass mt-6 rounded-3xl px-5 py-4 text-base leading-7 text-foreground">Chưa có đơn đang mở. Đơn sẽ hiện ở đây khi đã có lương, giờ làm và địa chỉ.</p>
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
