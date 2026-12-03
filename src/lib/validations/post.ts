import { z } from "zod";

import { contentSchema, thumbnailSchema } from "@/lib/validations/content";

export const postStatuses = ["draft", "published"] as const;

export const postFormSchema = z.object({
  id: z.uuid().optional(),
  title: z.string().trim().min(3, "Tiêu đề tối thiểu 3 ký tự"),
  excerpt: z.string().trim().min(10, "Mô tả ngắn tối thiểu 10 ký tự"),
  thumbnail_url: thumbnailSchema,
  content: contentSchema,
  status: z.enum(postStatuses),
});

export const postSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  slug: z.string(),
  excerpt: z.string(),
  thumbnail_url: z.string(),
  content: z.string(),
  status: z.enum(postStatuses),
  published_at: z.string().nullable(),
  created_at: z.string(),
});

export const postListSchema = z.array(postSchema);

export type PostFormInput = z.infer<typeof postFormSchema>;
export type PostRecord = z.infer<typeof postSchema>;
