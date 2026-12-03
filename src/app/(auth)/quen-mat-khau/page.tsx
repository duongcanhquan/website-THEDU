import type { Metadata } from "next";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { ForgotForm } from "./forgot-form";

export const metadata: Metadata = {
  title: "Quên mật khẩu",
  description: "Nhận email đặt lại mật khẩu TH EDU.",
};

export default function ForgotPasswordPage() {
  return (
    <Card className="w-full max-w-md rounded-xl border border-border/60 ring-0">
      <CardHeader>
        <CardTitle>Quên mật khẩu</CardTitle>
        <CardDescription>Nhập email đã đăng ký.</CardDescription>
      </CardHeader>
      <CardContent>
        <ForgotForm />
      </CardContent>
    </Card>
  );
}
