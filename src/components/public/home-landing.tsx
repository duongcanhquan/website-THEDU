import Image from "next/image";
import Link from "next/link";

import { PathsFilmPlayer } from "@/components/public/film";
import { HomeHero } from "@/components/public/home-hero";
import { SceneStrip } from "@/components/public/scene-strip";
import { photos } from "@/components/public/photos";

const doors = [
  { title: "Du học", href: "/du-hoc", image: photos.students, alt: "Sinh viên trên khuôn viên", line: "Trường và khóa tiếng Hoa" },
  { title: "Thực tập", href: "/thuc-tap", image: photos.intern, alt: "Nhóm thực tập trao đổi quanh bàn", line: "Làm trong doanh nghiệp" },
  { title: "Lao động", href: "/viec-lam", image: photos.work, alt: "Kỹ thuật viên trong xưởng", line: "Hợp đồng và mức lương" },
];

const places = [
  { title: "Đài Bắc lúc chiều", image: photos.taipei, alt: "Đài Bắc 101 dưới trời hoàng hôn" },
  { title: "Tháp 101", image: photos.skyline, alt: "Đài Bắc 101 giữa các tòa nhà" },
  { title: "Lớp học", image: photos.classroom, alt: "Giảng đường có sinh viên" },
  { title: "Xưởng", image: photos.work, alt: "Kỹ thuật viên trong xưởng" },
];

export function HomeLanding() {
  return (
    <main className="page-shell flex flex-col gap-8 py-3 lg:gap-10 lg:py-4">
      <HomeHero />

      <section aria-labelledby="film-heading" className="flex flex-col gap-4">
        <h2 id="film-heading" className="text-2xl font-semibold tracking-tight md:text-3xl">
          Ba cánh cửa
        </h2>
        <PathsFilmPlayer />
      </section>

      <section aria-labelledby="doors-heading">
        <h2 id="doors-heading" className="text-2xl font-semibold tracking-tight md:text-3xl">
          Chọn một hướng
        </h2>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">
          {doors.map((door) => (
            <li key={door.title}>
              <Link
                href={door.href}
                className="group relative block overflow-hidden rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <Image
                  src={door.image}
                  alt={door.alt}
                  width={1200}
                  height={900}
                  className="banner-drift aspect-[5/4] w-full object-cover sm:aspect-[4/5]"
                />
                <div className="absolute inset-x-3 bottom-3">
                  <div className="glass rounded-2xl px-4 py-3">
                    <p className="text-xl font-semibold text-foreground">{door.title}</p>
                    <p className="text-sm text-muted-foreground">{door.line}</p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <SceneStrip />

      <section aria-labelledby="island-heading">
        <div className="mb-5 flex items-end justify-between gap-4">
          <h2 id="island-heading" className="text-2xl font-semibold tracking-tight md:text-3xl">
            Đất nước trong ảnh
          </h2>
          <Link href="/dai-loan" className="inline-flex min-h-11 items-center text-sm font-medium text-primary">
            Xem câu chuyện
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {places.map((place) => (
            <li key={place.title} className="relative overflow-hidden rounded-[1.5rem]">
              <Image src={place.image} alt={place.alt} width={900} height={1100} className="banner-drift aspect-[4/5] w-full object-cover sm:aspect-[3/4]" />
              <div className="absolute inset-x-3 bottom-3">
                <div className="glass rounded-2xl px-4 py-3">
                  <p className="font-semibold text-foreground">{place.title}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
