import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { WorkFilmPlayer } from "@/components/public/film";
import { PathCards, PathNotes } from "@/components/public/path-reading";
import { PathStory } from "@/components/public/path-story";
import { photoForPlace } from "@/components/public/photos";
import { workNotes, workPlaces, workPrograms, workSteps } from "@/lib/path-stories";
import { listOpenJobs } from "@/services/jobs";

export const metadata: Metadata = {
  title: "Lao động Đài Loan",
  description: "Vì sao đi làm tại Đài Loan, hợp đồng cần ghi những gì, rồi ngành nghề và địa điểm.",
};

export default async function JobsPage() {
  const jobs = await listOpenJobs();

  return (
    <main className="page-shell flex flex-col gap-8 py-3 sm:py-4">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold tracking-wide text-teal-800 uppercase">Lao động</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-foreground md:text-5xl">Đi làm khi hợp đồng đã ghi rõ lương, ca và ngày về</h1>
        <p className="mt-4 text-lg leading-8 text-foreground">
          Việc thường gặp ở xưởng, điện tử, thực phẩm hoặc chăm sóc. Bạn đọc được lương trên hợp đồng trước khi bay.
        </p>
      </header>
      <div className="path-work flex flex-col gap-8 rounded-[1.75rem] px-3 py-6 sm:px-6 lg:px-8">
        <PathNotes notes={workNotes} />
        <PathCards
          title="Bốn nhóm việc"
          intro="Đơn tuyển ngành nào thì hồ sơ phải đúng ngành đó."
          cards={workPrograms}
        />
        <PathCards
          title="Ba vùng việc làm"
          intro="Xưởng thường nằm ở khu công nghiệp. Hãy đọc địa chỉ trên đơn trước khi nhận."
          cards={workPlaces}
        />
        <WorkFilmPlayer />
        <a href="#lo-trinh-lao-dong" className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--path)]">
          Xem điều kiện trước khi ký
        </a>
        <div id="lo-trinh-lao-dong">
          <PathStory steps={workSteps} label="Lộ trình lao động Đài Loan" />
        </div>
      </div>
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
