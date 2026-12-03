import type { Metadata } from "next";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { RegisterForm } from "./register-form";

export const metadata: Metadata = {
  title: "Đăng ký",
  description: "Tạo tài khoản học viên trên TH EDU.",
};

export default function RegisterPage() {
  return (
    <Card className="w-full max-w-md rounded-xl border border-border/60 ring-0">
      <CardHeader>
        <CardTitle>Đăng ký</CardTitle>
        <CardDescription>Tài khoản mới có vai trò học viên.</CardDescription>
      </CardHeader>
      <CardContent>
        <RegisterForm />
      </CardContent>
    </Card>
  );
}
