import type { Metadata } from "next";
import Link from "next/link";

import { PathScreen } from "@/components/public/path-screen";
import { buttonVariants } from "@/components/ui/button";
import { blocksFor } from "@/lib/site-defaults";
import { stepsFromBlocks } from "@/lib/path-stories";
import { listPublicBlocks } from "@/services/site-content";
import { Clock3, FileCheck, UserRound } from "lucide-react";
import { cn } from "cn";

export const metadata: Metadata = {
  title: "Thực tập Đài Loan",
  description: "Thực tập khác hợp đồng lao động, chỗ làm ở khách sạn, xưởng hoặc chăm sóc, rồi chỗ ở và ngày về.",
};

export default async function InternshipPage() {
  const blocks = await listPublicBlocks("thuc-tap");
  const heading = blocksFor(blocks, "thuc-tap", "heading")[0];

  return (
    <main className="page-shell flex flex-col gap-8 py-3 sm:py-4">
      <PathScreen
        wash="path-intern"
        kicker={heading?.kicker || "Thực tập"}
        title={heading?.title || "Làm thử khi còn đi học, giấy thực tập không phải hợp đồng"}
        cards={blocksFor(blocks, "thuc-tap", "card")}
        steps={stepsFromBlocks(blocksFor(blocks, "thuc-tap", "beat"))}
        icons={[Clock3, UserRound, FileCheck]}
      />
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
