import type { Metadata } from "next";
import Link from "next/link";

import { InternFilmPlayer } from "@/components/public/film";
import { PathCards, PathNotes } from "@/components/public/path-reading";
import { PathStory } from "@/components/public/path-story";
import { buttonVariants } from "@/components/ui/button";
import { internNotes, internPlaces, internPrograms, internSteps } from "@/lib/path-stories";
import { cn } from "cn";

export const metadata: Metadata = {
  title: "Thực tập Đài Loan",
  description: "Vì sao nên thực tập tại Đài Loan, giấy thực tập khác hợp đồng ra sao, rồi các hướng làm và địa điểm.",
};

export default function InternshipPage() {
  return (
    <main className="page-shell flex flex-col gap-8 py-3 sm:py-4">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold tracking-wide text-amber-800 uppercase">Thực tập</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-foreground md:text-5xl">Thử việc thật trước khi ký hợp đồng dài hạn</h1>
        <p className="mt-4 text-lg leading-8 text-foreground">
          Một kỳ trong doanh nghiệp cho bạn biết giờ làm, người hướng dẫn và việc được giao. Giấy thực tập không phải hợp đồng lao động.
        </p>
      </header>
      <div className="path-intern flex flex-col gap-8 rounded-[1.75rem] px-3 py-6 sm:px-6 lg:px-8">
        <PathNotes notes={internNotes} />
        <PathCards
          title="Ba hướng thực tập"
          intro="Chọn một hướng. Lời mời chưa có tên công ty và giờ làm thì chưa phải một chỗ thực tập."
          cards={internPrograms}
        />
        <PathCards
          title="Chỗ làm nằm ở đâu"
          intro="Chỗ làm là địa chỉ ghi trong thư nhận, không phải địa chỉ trên ảnh."
          cards={internPlaces}
        />
        <InternFilmPlayer />
        <a href="#lo-trinh-thuc-tap" className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--path)]">
          Xem giấy tờ của một kỳ
        </a>
        <div id="lo-trinh-thuc-tap">
          <PathStory steps={internSteps} label="Lộ trình thực tập Đài Loan" />
        </div>
      </div>
      <div className="glass rounded-[1.75rem] p-6">
        <p className="max-w-2xl text-base leading-8 text-foreground">
          Một chỗ thực tập cần có tên công ty, giờ làm và người hướng dẫn. Việc làm dài hạn nằm ở trang lao động.
        </p>
        <Link href="/viec-lam" className={cn(buttonVariants(), "mt-5 h-11 px-5")}>
          Xem đơn đang mở
        </Link>
      </div>
    </main>
  );
}
