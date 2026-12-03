import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "cn";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: "TH EDUINTERN tư vấn du học, đào tạo nghề và việc làm tại Nhật Bản, Đức, Hàn Quốc và Đài Loan.",
  openGraph: {
    title: `Giới thiệu | ${site.name}`,
    description: site.description,
  },
};

const points = [
  "Hồ sơ học bổng và đại học cho Nhật Bản, Hàn Quốc.",
  "Đào tạo nghề điều dưỡng và kỹ thuật cho Đức.",
  "Chương trình vừa học vừa làm tại Đài Loan.",
  "Đơn việc làm quốc tế có mức lương và điều kiện viết rõ.",
];

export default function AboutPage() {
  return (
    <main className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:px-6 md:py-20">
      <div className="overflow-hidden rounded-xl border border-border/60">
        <Image
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=80"
          alt="Sinh viên đi qua cổng trường đại học"
          width={1400}
          height={1000}
          className="aspect-[4/3] w-full object-cover"
          priority
        />
      </div>
      <div>
        <p className="text-sm font-medium text-primary">{site.name}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Công ty tư vấn du học và việc làm</h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          TH EDUINTERN làm việc với học viên và gia đình từ bước chọn nước đến lúc có văn bản về trường, hợp đồng nghề hoặc đơn việc làm.
        </p>
        <ul className="mt-6 flex flex-col gap-3 text-sm leading-6">
          {points.map((point) => (
            <li key={point} className="border-l-2 border-primary pl-3">
              {point}
            </li>
          ))}
        </ul>
        <Link href="/du-hoc" className={cn(buttonVariants(), "mt-8 h-11 px-5")}>
          Xem chương trình
        </Link>
      </div>
    </main>
  );
}
