import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Email không hợp lệ"),
  password: z.string().min(8, "Mật khẩu tối thiểu 8 ký tự"),
});

export const registerSchema = loginSchema.extend({
  name: z.string().trim().min(2, "Tên tối thiểu 2 ký tự"),
});

export const forgotPasswordSchema = z.object({
  email: z.email("Email không hợp lệ"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
