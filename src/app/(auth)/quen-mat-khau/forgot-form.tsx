"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { requestPasswordReset } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/lib/validations/auth";

export function ForgotForm() {
  const [pending, startTransition] = useTransition();
  const [done, setDone] = useState(false);
  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  if (done) {
    return <p className="text-sm text-muted-foreground">Nếu email tồn tại, hướng dẫn đặt lại mật khẩu đã được gửi.</p>;
  }

  return (
    <form
      className="flex flex-col gap-4"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        startTransition(async () => {
          const result = await requestPasswordReset(values);
          if (!result.success) {
            toast.error(result.error ?? "Không gửi được email");
            return;
          }
          toast.success("Đã gửi hướng dẫn");
          setDone(true);
        });
      })}
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" autoComplete="email" className="h-11" {...form.register("email")} />
        {form.formState.errors.email ? (
          <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
        ) : null}
      </div>
      <Button type="submit" className="h-11 cursor-pointer" disabled={pending}>
        {pending ? "Đang gửi" : "Gửi hướng dẫn"}
      </Button>
      <Link href="/dang-nhap" className="text-sm text-primary underline-offset-4 hover:underline">
        Quay lại đăng nhập
      </Link>
    </form>
  );
}
