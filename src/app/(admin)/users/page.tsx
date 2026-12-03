import type { Metadata } from "next";

import { RoleSelect } from "@/components/admin/role-select";
import { Badge } from "@/components/ui/badge";
import { listAccounts } from "@/services/accounts";
import { requireAdmin } from "@/services/auth";
import type { Role } from "@/types/auth";

export const metadata: Metadata = {
  title: "Nhân sự",
  description: "Quản lý tài khoản và phân quyền TH EDU.",
};

const roleLabel: Record<Role, string> = {
  admin: "Quản trị",
  staff: "Giáo vụ",
  user: "Học viên",
};

export default async function UsersPage() {
  const current = await requireAdmin();
  const accounts = await listAccounts();

  return (
    <main className="flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-semibold">Nhân sự</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Chỉ quản trị viên đổi được quyền giữa học viên, giáo vụ và quản trị.
        </p>
      </div>

      {accounts.length === 0 ? (
        <div className="rounded-xl border border-border/60 px-6 py-16 text-center">
          <p className="font-heading text-base font-semibold">Chưa có tài khoản</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
            Tài khoản xuất hiện sau khi có người đăng ký và bảng profiles đã được tạo.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border/60">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="border-b border-border/60 text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Họ tên</th>
                <th scope="col" className="px-4 py-3 font-medium">Email</th>
                <th scope="col" className="px-4 py-3 font-medium">Quyền hiện tại</th>
                <th scope="col" className="px-4 py-3 font-medium">Đổi quyền</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((account) => {
                const isSelf = account.id === current.id;
                return (
                  <tr key={account.id} className="border-b border-border/60 last:border-0">
                    <td className="px-4 py-3 font-medium text-foreground">
                      {account.full_name.trim() || "Chưa có tên"}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{account.email}</td>
                    <td className="px-4 py-3">
                      <Badge variant={account.role === "admin" ? "default" : "secondary"}>
                        {roleLabel[account.role]}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <RoleSelect userId={account.id} role={account.role} disabled={isSelf} />
                      {isSelf ? (
                        <p className="mt-1 text-xs text-muted-foreground">Không đổi quyền của chính bạn</p>
                      ) : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
