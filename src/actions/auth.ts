"use server";

import { redirect } from "next/navigation";

import { z } from "zod";

import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
} from "@/lib/validations/auth";
import type { ActionResult } from "@/types/action";

const adminAccount = "admin";
const adminEmail = "admin@theduinterns.com.vn";

function accountEmail(account: string): string | null {
  const value = account.trim().toLowerCase();
  if (value === adminAccount || value === adminEmail) return adminEmail;
  const parsed = z.email().safeParse(value);
  return parsed.success ? parsed.data : null;
}

const missingConfig: ActionResult<null> = {
  success: false,
  error: "Chưa cấu hình Supabase. Thêm URL và anon key vào môi trường.",
};

export async function signIn(input: unknown): Promise<ActionResult<null>> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Tài khoản hoặc mật khẩu không hợp lệ",
    };
  }
  const email = accountEmail(parsed.data.email);
  if (!email) return { success: false, error: "Tài khoản không đúng" };
  if (!isSupabaseConfigured()) return missingConfig;

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password: parsed.data.password,
  });
  if (error) {
    return { success: false, error: loginError(error.message) };
  }

  redirect("/admin");
}

function loginError(message: string): string {
  const text = message.toLowerCase();
  if (text.includes("invalid login") || text.includes("invalid credentials")) {
    return "Tài khoản hoặc mật khẩu không đúng";
  }
  if (text.includes("email not confirmed")) {
    return "Email chưa được xác nhận. Kiểm tra hộp thư trước khi đăng nhập.";
  }
  return "Không đăng nhập được. Thử lại sau.";
}

export async function signUp(input: unknown): Promise<ActionResult<null>> {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: "Thông tin đăng ký không hợp lệ" };
  }
  if (!isSupabaseConfigured()) return missingConfig;

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: { data: { full_name: parsed.data.name } },
  });
  if (error) return { success: false, error: "Không tạo được tài khoản" };

  return {
    success: true,
    data: null,
  };
}

export async function requestPasswordReset(
  input: unknown,
): Promise<ActionResult<null>> {
  const parsed = forgotPasswordSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: "Email không hợp lệ" };
  }
  if (!isSupabaseConfigured()) return missingConfig;

  const supabase = await createClient();
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${origin}/login`,
  });
  if (error) return { success: false, error: "Không gửi được email đặt lại mật khẩu" };

  return { success: true, data: null };
}

export async function signOut(): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/login");
}
