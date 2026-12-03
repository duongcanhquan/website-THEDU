"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { signIn } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";

export function LoginForm() {
  const [pending, startTransition] = useTransition();
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  return (
    <form
      className="flex flex-col gap-4"
      noValidate
      onSubmit={form.handleSubmit(
        (values) => {
          startTransition(async () => {
            const result = await signIn(values);
            if (!result.success) {
              toast.error(result.error ?? "Không đăng nhập được");
            }
          });
        },
        (errors) => {
          toast.error(errors.email?.message ?? errors.password?.message ?? "Vui lòng kiểm tra lại thông tin");
        },
      )}
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Tài khoản</Label>
        <Input
          id="email"
          type="text"
          autoComplete="username"
          placeholder="admin"
          className="h-11"
          aria-invalid={Boolean(form.formState.errors.email)}
          {...form.register("email")}
        />
        {form.formState.errors.email ? (
          <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
        ) : null}
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="password">Mật khẩu</Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          className="h-11"
          aria-invalid={Boolean(form.formState.errors.password)}
          {...form.register("password")}
        />
        {form.formState.errors.password ? (
          <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>
        ) : null}
      </div>
      <Button type="submit" className="h-11 cursor-pointer" disabled={pending}>
        {pending ? "Đang đăng nhập..." : "Đăng nhập"}
      </Button>
      <div className="flex justify-between text-sm">
        <Link href="/quen-mat-khau" className="text-primary underline-offset-4 hover:underline">
          Quên mật khẩu
        </Link>
        <Link href="/dang-ky" className="text-primary underline-offset-4 hover:underline">
          Tạo tài khoản
        </Link>
      </div>
    </form>
  );
}
