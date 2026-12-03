import { BookOpen, GraduationCap, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { site } from "@/lib/site";
import { cn } from "cn";

export const metadata: Metadata = {
  title: "Trang chủ",
  description: "Theo dõi lớp học, bài viết và vận hành nhà trường trên một giao diện rõ ràng.",
  openGraph: {
    title: `Trang chủ | ${site.name}`,
    description: site.description,
  },
};

const features = [
  {
    title: "Lộ trình rõ",
    description: "Học viên thấy bài học, hạn nộp và tiến độ mà không phải đoán.",
    icon: BookOpen,
  },
  {
    title: "Lớp học gọn",
    description: "Giáo vụ quản lý sĩ số, lịch và thông báo trong cùng một bảng.",
    icon: GraduationCap,
  },
  {
    title: "Phân quyền chặt",
    description: "Quản trị và giáo vụ vào khu admin. Học viên chỉ thấy phần của mình.",
    icon: ShieldCheck,
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="text-sm font-medium text-primary">Nhà trường</p>
          <h1 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            Học tập rõ ràng. Quản trị gọn.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
            {site.name} gom trang giới thiệu, bài viết và khu quản trị vào một hệ thống dễ đọc trên điện thoại lẫn máy tính.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/gioi-thieu" className={cn(buttonVariants(), "h-11 px-4")}>
              Xem giới thiệu
            </Link>
            <Link
              href="/dang-nhap"
              className={cn(buttonVariants({ variant: "outline" }), "h-11 px-4")}
            >
              Vào quản trị
            </Link>
          </div>
        </div>
        <Card className="rounded-xl border border-border/60 bg-card ring-0">
          <CardHeader>
            <CardTitle>Hôm nay</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-heading text-3xl font-semibold tabular-nums text-foreground">12</p>
              <p className="text-sm text-muted-foreground">Lớp đang mở</p>
            </div>
            <div>
              <p className="font-heading text-3xl font-semibold tabular-nums text-foreground">128</p>
              <p className="text-sm text-muted-foreground">Học viên</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 pb-16 md:grid-cols-3 md:px-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card key={feature.title} className="rounded-xl border border-border/60 bg-card ring-0">
              <CardHeader>
                <Icon aria-hidden="true" className="size-5 text-primary" />
                <CardTitle className="mt-3">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </section>
    </main>
  );
}
