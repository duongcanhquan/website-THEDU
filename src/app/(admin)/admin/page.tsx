import type { Metadata } from "next";

import { StatsCard } from "@/components/admin/stats-card";
import { DataTable } from "@/components/shared/data-table";
import { getDashboardOverview } from "@/services/dashboard";

export const metadata: Metadata = {
  title: "Tổng quan",
  description: "Bảng điều khiển quản trị TH EDU.",
};

export default async function DashboardPage() {
  const overview = await getDashboardOverview();

  return (
    <main className="flex flex-col gap-6">
      <section aria-label="Chỉ số" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overview.stats.map((stat) => (
          <StatsCard key={stat.id} stat={stat} />
        ))}
      </section>
      <section aria-labelledby="activity-heading" className="flex flex-col gap-3">
        <h2 id="activity-heading" className="text-lg font-semibold">
          Hoạt động gần đây
        </h2>
        <DataTable
          columns={[
            { key: "title", header: "Nội dung" },
            { key: "at", header: "Thời điểm" },
          ]}
          rows={overview.activity}
          searchPlaceholder="Tìm hoạt động"
          emptyTitle="Chưa có hoạt động"
          emptyDescription="Khi có bài mới, lượt ghi danh hoặc thay đổi lớp, chúng sẽ xuất hiện ở bảng này."
        />
      </section>
    </main>
  );
}
