import type { Metadata } from "next";
import Link from "next/link";

import { deleteJobAction } from "@/actions/jobs";
import { DeleteRowButton } from "@/components/admin/delete-row-button";
import { buttonVariants } from "@/components/ui/button";
import { listAdminJobs } from "@/services/jobs";

export const metadata: Metadata = { title: "Việc làm" };

export default async function JobsPage() {
  const jobs = await listAdminJobs();

  return (
    <main className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Việc làm</h2>
        <Link href="/admin/jobs/new" className={buttonVariants({ className: "h-11" })}>
          Thêm đơn hàng
        </Link>
      </div>
      {jobs.length === 0 ? (
        <div className="rounded-xl border border-border/60 px-6 py-16 text-center">
          <p className="font-heading text-base font-semibold">Chưa có đơn hàng</p>
          <p className="mt-2 text-sm text-muted-foreground">Thêm việc làm quốc tế và mô tả chi tiết bằng trình soạn thảo.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border/60">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="border-b border-border/60 text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Vị trí</th>
                <th className="px-4 py-3 font-medium">Lương</th>
                <th className="px-4 py-3 font-medium">Trạng thái</th>
                <th className="px-4 py-3 font-medium">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.id} className="border-b border-border/60 last:border-0">
                  <td className="px-4 py-3">
                    <Link href={`/admin/jobs/${job.id}`} className="font-medium text-primary">
                      {job.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{job.salary_range}</td>
                  <td className="px-4 py-3">{job.status === "open" ? "Đang tuyển" : "Đã đóng"}</td>
                  <td className="px-4 py-3">
                    <DeleteRowButton id={job.id} label={job.title} action={deleteJobAction} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
