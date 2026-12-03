"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { signUp } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";

export function RegisterForm() {
  const [pending, startTransition] = useTransition();
  const [done, setDone] = useState(false);
  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  if (done) {
    return (
      <p className="text-sm text-muted-foreground">
        Đã gửi yêu cầu tạo tài khoản. Kiểm tra email trước khi đăng nhập.
      </p>
    );
  }

  return (
    <form
      className="flex flex-col gap-4"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        startTransition(async () => {
          const result = await signUp(values);
          if (!result.success) {
            toast.error(result.error ?? "Không tạo được tài khoản");
            return;
          }
          toast.success("Đã ghi nhận đăng ký");
          setDone(true);
        });
      })}
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">Họ và tên</Label>
        <Input id="name" autoComplete="name" className="h-11" {...form.register("name")} />
        {form.formState.errors.name ? (
          <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
        ) : null}
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" autoComplete="email" className="h-11" {...form.register("email")} />
        {form.formState.errors.email ? (
          <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
        ) : null}
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="password">Mật khẩu</Label>
        <Input
          id="password"
          type="password"
          autoComplete="new-password"
          className="h-11"
          {...form.register("password")}
        />
        {form.formState.errors.password ? (
          <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>
        ) : null}
      </div>
      <Button type="submit" className="h-11 cursor-pointer" disabled={pending}>
        {pending ? "Đang tạo" : "Tạo tài khoản"}
      </Button>
      <Link href="/dang-nhap" className="text-sm text-primary underline-offset-4 hover:underline">
        Đã có tài khoản
      </Link>
    </form>
  );
}
