import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().min(1, "Nhập tài khoản").max(160),
  password: z.string().min(8, "Mật khẩu tối thiểu 8 ký tự"),
});

export const registerSchema = z.object({
  email: z.email("Email không hợp lệ"),
  password: z.string().min(8, "Mật khẩu tối thiểu 8 ký tự"),
  name: z.string().trim().min(2, "Tên tối thiểu 2 ký tự"),
});

export const forgotPasswordSchema = z.object({
  email: z.email("Email không hợp lệ"),
});

export const updateRoleSchema = z.object({
  userId: z.uuid("Tài khoản không hợp lệ"),
  role: z.enum(["admin", "staff", "user"]),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type UpdateRoleInput = z.infer<typeof updateRoleSchema>;
