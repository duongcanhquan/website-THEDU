import type { Metadata } from "next";

import { Footer } from "@/components/shared/footer";
import { Navbar } from "@/components/shared/navbar";
import { NotFoundState } from "@/components/shared/not-found-state";

export const metadata: Metadata = {
  title: "Không tìm thấy trang",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <NotFoundState
        title="Không tìm thấy trang"
        description="Đường dẫn không còn hoặc chưa được xuất bản. Bạn có thể quay về trang chủ."
        href="/"
        action="Về trang chủ"
      />
      <Footer />
    </>
  );
}
