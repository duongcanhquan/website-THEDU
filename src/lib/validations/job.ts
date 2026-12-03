import { z } from "zod";

import { contentSchema, thumbnailSchema } from "@/lib/validations/content";

export const jobStatuses = ["open", "closed"] as const;

export const jobFormSchema = z.object({
  id: z.uuid().optional(),
  title: z.string().trim().min(3, "Tiêu đề tối thiểu 3 ký tự"),
  country: z.string().trim().min(2, "Nhập quốc gia"),
  industry: z.string().trim().min(2, "Nhập ngành"),
  salary_range: z.string().trim().min(2, "Nhập mức lương"),
  requirements: z.string().trim().min(2, "Nhập điều kiện"),
  benefits: z.string().trim().min(2, "Nhập quyền lợi"),
  thumbnail_url: thumbnailSchema,
  deadline: z.string().trim(),
  slots: z.number().int().min(0, "Số chỗ không âm"),
  content: contentSchema,
  status: z.enum(jobStatuses),
});

export const jobSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  slug: z.string(),
  country: z.string(),
  industry: z.string(),
  salary_range: z.string(),
  requirements: z.string(),
  benefits: z.string(),
  thumbnail_url: z.string(),
  deadline: z.string(),
  slots: z.number().int(),
  content: z.string(),
  status: z.enum(jobStatuses),
  created_at: z.string(),
});

export const jobListSchema = z.array(jobSchema);

export type JobFormInput = z.infer<typeof jobFormSchema>;
export type JobRecord = z.infer<typeof jobSchema>;
