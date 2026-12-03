import type { Metadata } from "next";
import Link from "next/link";

import { deleteProgramAction } from "@/actions/programs";
import { DeleteRowButton } from "@/components/admin/delete-row-button";
import { buttonVariants } from "@/components/ui/button";
import { listAdminPrograms } from "@/services/programs";

export const metadata: Metadata = { title: "Chương trình" };

export default async function ProgramsPage() {
  const programs = await listAdminPrograms();

  return (
    <main className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Chương trình</h2>
        <Link href="/admin/programs/new" className={buttonVariants({ className: "h-11" })}>
          Thêm chương trình
        </Link>
      </div>
      {programs.length === 0 ? (
        <div className="rounded-xl border border-border/60 px-6 py-16 text-center">
          <p className="font-heading text-base font-semibold">Chưa có chương trình</p>
          <p className="mt-2 text-sm text-muted-foreground">Thêm chương trình du học hoặc đào tạo để xuất bản.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border/60">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="border-b border-border/60 text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Tên</th>
                <th className="px-4 py-3 font-medium">Quốc gia</th>
                <th className="px-4 py-3 font-medium">Trạng thái</th>
                <th className="px-4 py-3 font-medium">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {programs.map((program) => (
                <tr key={program.id} className="border-b border-border/60 last:border-0">
                  <td className="px-4 py-3">
                    <Link href={`/admin/programs/${program.id}`} className="font-medium text-primary">
                      {program.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{program.country}</td>
                  <td className="px-4 py-3">{program.status === "published" ? "Xuất bản" : "Bản nháp"}</td>
                  <td className="px-4 py-3">
                    <DeleteRowButton id={program.id} label={program.title} action={deleteProgramAction} />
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
