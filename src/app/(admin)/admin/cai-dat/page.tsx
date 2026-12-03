import type { Metadata } from "next";
import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireStaff } from "@/services/auth";

export const metadata: Metadata = {
  title: "Cài đặt",
  description: "Cài đặt hệ thống TH EDU.",
};

export default async function SettingsPage() {
  await requireStaff();

  return (
    <main>
      <Card className="rounded-xl border border-border/60 ring-0">
        <CardHeader>
          <CardTitle>Cài đặt</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Tên, mô tả và email chân trang sửa ở{" "}
            <Link href="/admin/noi-dung" className="text-primary underline-offset-4 hover:underline">
              Nội dung
            </Link>
            , mục Thông tin chung. Ảnh tải lên Cloudflare R2 ở{" "}
            <Link href="/admin/thu-vien" className="text-primary underline-offset-4 hover:underline">
              Thư viện
            </Link>
            .
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
