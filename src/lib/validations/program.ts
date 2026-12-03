import { z } from "zod";

import { contentSchema, thumbnailSchema } from "@/lib/validations/content";

export const programCategories = ["du-hoc", "dao-tao-nghe", "ngoai-ngu"] as const;
export const programStatuses = ["draft", "published"] as const;

export const programFormSchema = z.object({
  id: z.uuid().optional(),
  title: z.string().trim().min(3, "Tiêu đề tối thiểu 3 ký tự"),
  category: z.enum(programCategories),
  country: z.string().trim().min(2, "Nhập quốc gia"),
  tuition_fee: z.string().trim().min(1, "Nhập học phí hoặc học bổng"),
  scholarship_info: z.string().trim(),
  duration: z.string().trim().min(1, "Nhập thời lượng"),
  thumbnail_url: thumbnailSchema,
  summary: z.string().trim().min(10, "Tóm tắt tối thiểu 10 ký tự"),
  content: contentSchema,
  is_featured: z.boolean(),
  status: z.enum(programStatuses),
});

export const programSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  slug: z.string(),
  category: z.enum(programCategories),
  country: z.string(),
  tuition_fee: z.string(),
  scholarship_info: z.string(),
  duration: z.string(),
  thumbnail_url: z.string(),
  summary: z.string(),
  content: z.string(),
  is_featured: z.boolean(),
  status: z.enum(programStatuses),
  created_at: z.string(),
});

export const programListSchema = z.array(programSchema);

export type ProgramFormInput = z.infer<typeof programFormSchema>;
export type ProgramRecord = z.infer<typeof programSchema>;
