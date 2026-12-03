import type { Metadata } from "next";
import Link from "next/link";

import { CompanyFilmPlayer } from "@/components/public/film";
import { photos } from "@/components/public/photos";
import { ScrollStory, type StoryBeat } from "@/components/public/scroll-story";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "cn";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: "TH EDUINTERN tư vấn du học, thực tập và lao động tại Đài Loan.",
  openGraph: {
    title: `Giới thiệu | ${site.name}`,
    description: site.description,
  },
};

const beats: StoryBeat[] = [
  {
    id: "mot-nuoc",
    kicker: "Định vị",
    title: "Không trải nhiều nước",
    text: "TH EDUINTERN chỉ tư vấn Đài Loan. Du học, thực tập và lao động dùng chung một bộ hiểu biết về trường, xưởng và giấy tờ.",
    image: photos.taipei,
    alt: "Đài Bắc 101 dưới trời hoàng hôn",
  },
  {
    id: "hoc",
    kicker: "Du học",
    title: "Chọn trường theo học bạ",
    text: "Ngành, kỳ tuyển, học phí và chỗ ở được viết trước khi học viên đóng hồ sơ. Không dùng một mẫu cho mọi người.",
    image: photos.campus,
    alt: "Khuôn viên trường",
  },
  {
    id: "tap",
    kicker: "Thực tập",
    title: "Thấy việc trước khi ký dài hạn",
    text: "Thực tập cho biết ca, người hướng dẫn và việc được giao. Phù hợp người muốn đứng trong doanh nghiệp Đài Loan trước.",
    image: photos.intern,
    alt: "Buổi làm việc nhóm",
  },
  {
    id: "lam",
    kicker: "Lao động",
    title: "Hợp đồng là căn cứ",
    text: "Lương, bảo hiểm, chỗ ở và ngày về phải có trên giấy. Lời hứa miệng không thay cho dòng trong hợp đồng.",
    image: photos.work,
    alt: "Công việc kỹ thuật",
  },
];

export default function AboutPage() {
  return (
    <main className="page-shell py-3 sm:py-4">
      <p className="text-sm font-medium text-primary">{site.name}</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
        Người dẫn đường sang Đài Loan
      </h1>
      <div className="mt-6">
        <CompanyFilmPlayer />
      </div>
      <ScrollStory beats={beats} />
      <div className="mb-10">
        <Link href="/dai-loan" className={cn(buttonVariants(), "h-11 px-5")}>
          Xem Đài Loan
        </Link>
      </div>
    </main>
  );
}
