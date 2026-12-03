import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageBanner } from "@/components/public/page-banner";
import { photoForPlace, photos } from "@/components/public/photos";
import { listPublishedPrograms } from "@/services/programs";

export const metadata: Metadata = {
  title: "Du học Đài Loan",
  description: "Chương trình du học và khóa tiếng Hoa tại Đài Loan.",
};

export default async function ProgramsPage() {
  const programs = await listPublishedPrograms();

  return (
    <main className="page-shell py-3 sm:py-4">
      <PageBanner
        kicker="Du học Đài Loan"
        title="Chương trình đang mở"
        image={photos.students}
        alt="Sinh viên trên khuôn viên"
        slides={[
          { src: photos.students, alt: "Sinh viên trên khuôn viên", label: "Khuôn viên" },
          { src: photos.classroom, alt: "Giảng đường có sinh viên", label: "Lớp tiếng Hoa" },
          { src: photos.campus, alt: "Cổng trường đại học", label: "Trường" },
          { src: photos.taipei, alt: "Đài Bắc 101 dưới trời hoàng hôn", label: "Đài Bắc" },
        ]}
      />
      {programs.length === 0 ? (
        <p className="glass mt-6 rounded-3xl px-5 py-4 text-sm text-muted-foreground">Chưa có chương trình xuất bản.</p>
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
