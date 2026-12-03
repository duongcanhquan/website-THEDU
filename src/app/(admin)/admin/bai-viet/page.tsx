import type { Metadata } from "next";

import { DataTable } from "@/components/shared/data-table";
import { requireStaff } from "@/services/auth";

export const metadata: Metadata = {
  title: "Bài viết",
  description: "Quản lý bài viết nhà trường.",
};

export default async function AdminArticlesPage() {
  await requireStaff();

  return (
    <main className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Bài viết</h2>
      <DataTable<{ id: string; title: string; status: string }>
        columns={[
          { key: "title", header: "Tiêu đề" },
          { key: "status", header: "Trạng thái" },
        ]}
        rows={[]}
        searchPlaceholder="Tìm bài viết"
        emptyTitle="Chưa có bài viết"
        emptyDescription="Tạo bài viết sau khi bảng articles và chính sách RLS đã sẵn sàng."
      />
    </main>
  );
}
