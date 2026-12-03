import type { Metadata } from "next";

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
            Chưa có mục cài đặt. Kết nối Supabase trước khi lưu cấu hình nhà trường.
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
