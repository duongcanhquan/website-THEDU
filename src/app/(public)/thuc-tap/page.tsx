import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageBanner } from "@/components/public/page-banner";
import { photos } from "@/components/public/photos";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

export const metadata: Metadata = {
  title: "Thực tập Đài Loan",
  description: "Thực tập tại doanh nghiệp Đài Loan: ca làm, người hướng dẫn và việc được giao.",
};

const cards = [
  { title: "Văn phòng và dịch vụ", image: photos.intern, alt: "Nhóm thực tập trong văn phòng" },
  { title: "Xưởng và kỹ thuật", image: photos.work, alt: "Thực tập trong xưởng" },
  { title: "Chăm sóc", image: photos.care, alt: "Môi trường chăm sóc" },
];

export default function InternshipPage() {
  return (
    <main className="page-shell flex flex-col gap-5 py-3 sm:py-4">
      <PageBanner
        kicker="Thực tập"
        title="Làm việc trong doanh nghiệp Đài Loan"
        image={photos.intern}
        alt="Nhóm đang trao đổi công việc"
        slides={[
          { src: photos.intern, alt: "Nhóm thực tập trong văn phòng", label: "Văn phòng" },
          { src: photos.work, alt: "Thực tập trong xưởng", label: "Xưởng" },
          { src: photos.care, alt: "Môi trường chăm sóc", label: "Chăm sóc" },
        ]}
      />
      <ul className="grid gap-3 md:grid-cols-3">
        {cards.map((card) => (
          <li key={card.title} className="relative overflow-hidden rounded-[1.5rem]">
            <Image src={card.image} alt={card.alt} width={1200} height={900} className="banner-drift aspect-[4/3] w-full object-cover" />
            <div className="absolute inset-x-3 bottom-3">
              <div className="glass rounded-2xl px-4 py-3">
                <h2 className="text-lg font-semibold text-foreground">{card.title}</h2>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="glass rounded-[1.75rem] p-6">
        <p className="max-w-2xl text-base leading-7 text-muted-foreground">
          Thực tập ghi rõ nơi làm, giờ ca và người hướng dẫn. Đơn đang mở nằm cùng danh sách lao động.
        </p>
        <Link href="/viec-lam" className={cn(buttonVariants(), "mt-5 h-11 px-5")}>
          Xem đơn đang mở
        </Link>
      </div>
    </main>
  );
}
