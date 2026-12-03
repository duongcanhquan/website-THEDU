import type { Metadata } from "next";

import { site } from "@/lib/site";

import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Đăng nhập",
  description: `Đăng nhập khu quản trị ${site.name}.`,
};

export default function LoginPage() {
  return (
    <section className="w-full max-w-md">
      <p className="text-sm font-medium text-primary">{site.name}</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Đăng nhập</h1>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        Dành cho quản trị viên và giáo vụ. Học viên không vào được khu quản trị.
      </p>
      <div className="mt-8 rounded-xl border border-border/60 bg-card p-6">
        <LoginForm />
      </div>
    </section>
  );
}
