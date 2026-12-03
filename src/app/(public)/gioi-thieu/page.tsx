import type { Metadata } from "next";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: "TH EDU giúp nhà trường công bố thông tin và vận hành lớp học ở một nơi.",
  openGraph: {
    title: `Giới thiệu | ${site.name}`,
    description: site.description,
  },
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-14 md:px-6">
      <p className="text-sm font-medium text-primary">Về chúng tôi</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Một cổng cho nhà trường</h1>
      <div className="mt-6 space-y-4 text-base leading-7 text-muted-foreground">
        <p>
          Trang công khai dùng để giới thiệu chương trình và đăng bài. Khu quản trị nằm tách biệt, chỉ dành cho quản trị viên và giáo vụ.
        </p>
        <p>
          Giao diện ưu tiên chữ rõ, tương phản cao và bố cục phẳng để đọc lâu vẫn thoải mái trên điện thoại.
        </p>
      </div>
    </main>
  );
}
