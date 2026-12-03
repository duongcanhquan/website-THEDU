import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { StudyFilmPlayer } from "@/components/public/film";
import { PathCards, PathNotes } from "@/components/public/path-reading";
import { PathStory } from "@/components/public/path-story";
import { photoForPlace } from "@/components/public/photos";
import { studyNotes, studyPlaces, studyPrograms, studySteps } from "@/lib/path-stories";
import { listPublishedPrograms } from "@/services/programs";

export const metadata: Metadata = {
  title: "Du học Đài Loan",
  description: "Vì sao học tại Đài Loan, hệ thống Hoa ngữ và đại học, rồi các chương trình và thành phố.",
};

export default async function ProgramsPage() {
  const programs = await listPublishedPrograms();

  return (
    <main className="page-shell flex flex-col gap-8 py-3 sm:py-4">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold tracking-wide text-sky-800 uppercase">Du học</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-foreground md:text-5xl">Học tiếng Hoa và một nghề tại Đài Loan</h1>
        <p className="mt-4 text-lg leading-8 text-foreground">
          Học tiếng Hoa trước. Sau đó chọn bậc học, thành phố và tính riêng từng khoản chi phí.
        </p>
      </header>
      <div className="path-study flex flex-col gap-8 rounded-[1.75rem] px-3 py-6 sm:px-6 lg:px-8">
        <PathNotes notes={studyNotes} />
        <PathCards
          title="Ba chương trình"
          intro="Tiếng chưa đủ thì học khóa Hoa ngữ. Mỗi bậc học cần một bộ hồ sơ riêng."
          cards={studyPrograms}
        />
        <PathCards
          title="Ba thành phố"
          intro="Chọn thành phố theo trường bạn vào và tiền nhà bạn trả được."
          cards={studyPlaces}
        />
        <StudyFilmPlayer />
        <a href="#lo-trinh-du-hoc" className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--path)]">
          Xem cách nộp hồ sơ
        </a>
        <div id="lo-trinh-du-hoc">
          <PathStory steps={studySteps} label="Lộ trình du học Đài Loan" />
        </div>
      </div>
      {programs.length === 0 ? (
        <p className="glass mt-6 rounded-3xl px-5 py-4 text-base leading-7 text-foreground">Chưa có khóa của từng trường. Khi có tên trường, kỳ nhập học và học phí riêng, khóa sẽ hiện ở đây.</p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {programs.map((program) => (
            <li key={program.id}>
              <Link
                href={`/du-hoc/${program.slug}`}
                className="group block overflow-hidden rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <div className="relative">
                  <Image
                    src={program.thumbnail_url || photoForPlace(program.country)}
                    alt={program.title}
                    width={1200}
                    height={800}
                    className="banner-drift aspect-[16/10] w-full object-cover"
                  />
                  <div className="absolute inset-x-3 bottom-3">
                    <div className="glass rounded-2xl px-4 py-3">
                      <p className="text-xs font-medium text-primary">{program.country}</p>
                      <h2 className="text-lg font-semibold text-foreground">{program.title}</h2>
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
