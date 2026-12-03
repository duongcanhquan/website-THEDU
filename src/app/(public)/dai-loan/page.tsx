import type { Metadata } from "next";
import Link from "next/link";

import { TaiwanFilmPlayer } from "@/components/public/film";
import { photos } from "@/components/public/photos";
import { ScrollStory, type StoryBeat } from "@/components/public/scroll-story";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

export const metadata: Metadata = {
  title: "Đài Loan",
  description: "Đất nước, nhịp sống và tiềm năng du học, thực tập, lao động tại Đài Loan.",
};

const beats: StoryBeat[] = [
  {
    id: "dao",
    kicker: "Đất nước",
    title: "Một hòn đảo đông người, gần Việt Nam",
    text: "Đài Loan nằm trên eo biển, có núi ở giữa và đồng bằng ven biển. Đài Bắc, Đài Trung, Cao Hùng là ba cửa chính để học và làm.",
    image: photos.taipei,
    alt: "Đài Bắc 101 nhìn từ thành phố",
  },
  {
    id: "pho",
    kicker: "Nhịp sống",
    title: "Đài Bắc, tháp 101 và núi phía sau",
    text: "Đi lại bằng tàu và xe buýt. Núi nằm ngay sau các tòa nhà. Người mới hòa được nếu chịu học tiếng Hoa căn bản.",
    image: photos.skyline,
    alt: "Đài Bắc 101 giữa thành phố",
  },
  {
    id: "hoc",
    kicker: "Du học",
    title: "Trường mở từ khóa tiếng đến đại học",
    text: "Hoa ngữ, cao đẳng và đại học. Học phí và chỗ ở cần được liệt kê trước, không gộp thành một con số chung.",
    image: photos.classroom,
    alt: "Giảng đường có sinh viên",
  },
  {
    id: "tap",
    kicker: "Thực tập",
    title: "Doanh nghiệp nhận người đang học",
    text: "Thực tập giúp thấy ca làm, người hướng dẫn và việc thật. Đây là bước đứng giữa nhà trường và hợp đồng dài.",
    image: photos.intern,
    alt: "Nhóm làm việc trong văn phòng",
  },
  {
    id: "lam",
    kicker: "Lao động",
    title: "Xưởng, điện tử, thực phẩm, chăm sóc",
    text: "Nhu cầu người làm vẫn có ở sản xuất và dịch vụ. Tiềm năng nằm ở hồ sơ khớp việc, không nằm ở lời mời chung chung.",
    image: photos.work,
    alt: "Kỹ thuật viên trong nhà xưởng",
  },
  {
    id: "bien",
    kicker: "Tiềm năng",
    title: "Bay ngắn, cửa còn mở",
    text: "Với người Việt, Đài Loan gần về đường bay và gần về nhịp làm việc. Người chuẩn bị tiếng, sức khỏe và giấy tờ đúng hạn vẫn có lối vào.",
    image: photos.campus,
    alt: "Khuôn viên trường đại học",
  },
];

export default function TaiwanPage() {
  return (
    <main className="page-shell py-3 sm:py-4">
      <p className="text-sm font-medium text-primary">Đài Loan</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
        Đất nước để học, thực tập và đi làm
      </h1>
      <div className="mt-6">
        <TaiwanFilmPlayer />
      </div>
      <ScrollStory beats={beats} />
      <div className="glass mb-8 flex flex-col gap-4 rounded-[1.75rem] p-6 md:flex-row md:items-center md:justify-between">
        <p className="text-lg font-semibold text-foreground">Chọn hướng rồi đối chiếu hồ sơ.</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/du-hoc" className={cn(buttonVariants(), "h-11 px-5")}>
            Du học
          </Link>
          <Link href="/thuc-tap" className={cn(buttonVariants({ variant: "outline" }), "h-11 px-5")}>
            Thực tập
          </Link>
          <Link href="/viec-lam" className={cn(buttonVariants({ variant: "outline" }), "h-11 px-5")}>
            Lao động
          </Link>
        </div>
      </div>
    </main>
  );
}
