import { z } from "zod";

export const applicationTracks = ["Du học", "Thực tập", "Lao động"] as const;
export const applicationStatuses = ["new", "consulting", "accepted", "rejected"] as const;

export const applicationFormSchema = z.object({
  fullName: z.string().trim().min(2, "Nhập họ tên").max(80),
  phone: z.string().trim().min(8, "Số điện thoại chưa đủ").max(20),
  email: z.email("Email không hợp lệ"),
  track: z.enum(applicationTracks, { error: "Chọn du học, thực tập hoặc lao động" }),
  note: z.string().trim().min(10, "Viết rõ nhu cầu, ít nhất 10 ký tự").max(1000),
});

export const applicationSchema = z.object({
  id: z.uuid(),
  full_name: z.string(),
  phone: z.string(),
  email: z.string(),
  education_level: z.string(),
  note: z.string(),
  status: z.enum(applicationStatuses),
  created_at: z.string(),
});

export type ApplicationFormInput = z.infer<typeof applicationFormSchema>;
export type ApplicationRecord = z.infer<typeof applicationSchema>;
