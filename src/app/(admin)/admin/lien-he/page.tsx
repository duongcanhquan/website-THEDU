import type { Metadata } from "next";

import { updateApplicationStatusAction } from "@/actions/applications";
import { listApplications } from "@/services/applications";
import { applicationStatuses } from "@/lib/validations/application";

export const metadata: Metadata = { title: "Hồ sơ liên hệ" };

const statusLabel = {
  new: "Mới",
  consulting: "Đang xem",
  accepted: "Đã nhận",
  rejected: "Không phù hợp",
} as const;

export default async function ApplicationsPage() {
  const rows = await listApplications();

  return (
    <main className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Hồ sơ ứng tuyển</h2>
      {rows.length === 0 ? (
        <p className="rounded-xl border border-border/60 px-6 py-16 text-center text-sm text-muted-foreground">
          Chưa có hồ sơ nào được gửi.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border/60">
          <table className="w-full min-w-[52rem] text-left text-sm">
            <thead className="border-b border-border/60 text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Người gửi</th>
                <th className="px-4 py-3 font-medium">Hướng</th>
                <th className="px-4 py-3 font-medium">Nhu cầu</th>
                <th className="px-4 py-3 font-medium">Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-border/60 align-top last:border-0">
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground">{row.full_name}</p>
                    <p>{row.phone}</p>
                    <p>{row.email}</p>
                    <p className="text-muted-foreground">{new Date(row.created_at).toLocaleString("vi-VN")}</p>
                  </td>
                  <td className="px-4 py-3">{row.education_level}</td>
                  <td className="max-w-sm px-4 py-3 leading-6">{row.note}</td>
                  <td className="px-4 py-3">
                    <form action={updateApplicationStatusAction} className="flex flex-col gap-2">
                      <input type="hidden" name="id" value={row.id} />
                      <select name="status" defaultValue={row.status} className="h-11 rounded-lg border border-border/60 bg-background px-3" aria-label={`Trạng thái của ${row.full_name}`}>
                        {applicationStatuses.map((status) => (
                          <option key={status} value={status}>
                            {statusLabel[status]}
                          </option>
                        ))}
                      </select>
                      <button type="submit" className="h-11 rounded-lg border border-border/60 px-3 font-medium">
                        Lưu
                      </button>
                    </form>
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
