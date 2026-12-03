import type { Metadata } from "next";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { allowDevAdminPreview } from "@/lib/supabase/env";

import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Đăng nhập",
  description: "Đăng nhập vào khu quản trị TH EDU.",
};

export default function LoginPage() {
  return (
    <Card className="w-full max-w-md rounded-xl border border-border/60 ring-0">
      <CardHeader>
        <CardTitle>Đăng nhập</CardTitle>
        <CardDescription>Dành cho quản trị viên và giáo vụ.</CardDescription>
      </CardHeader>
      <CardContent>
        {allowDevAdminPreview() ? (
          <p className="mb-4 rounded-lg border border-border/60 bg-muted px-3 py-2 text-sm text-muted-foreground">
            Máy local chưa có Supabase. Mở /admin để xem layout quản trị.
          </p>
        ) : null}
        <LoginForm />
      </CardContent>
    </Card>
  );
}
