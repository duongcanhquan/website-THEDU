import { z } from "zod";

import { sitePages, siteSlots } from "@/types/site-content";

const pageSchema = z.enum(sitePages);
const slotSchema = z.enum(siteSlots);

export const siteBlockSchema = z.object({
  id: z.uuid(),
  page: pageSchema,
  slot: slotSchema,
  kicker: z.string(),
  title: z.string(),
  body: z.string(),
  image_url: z.string(),
  image_alt: z.string(),
  href: z.string(),
  sort_order: z.number().int(),
});

export const siteBlockFormSchema = z.object({
  id: z.uuid().optional(),
  page: pageSchema,
  slot: slotSchema,
  kicker: z.string().trim().max(80),
  title: z.string().trim().min(1, "Nhập tiêu đề").max(180),
  body: z.string().trim().max(600),
  image_url: z.string().trim().max(500),
  image_alt: z.string().trim().max(180),
  href: z.string().trim().max(200),
  sort_order: z.number().int().min(0).max(99),
});

export const mediaSchema = z.object({
  id: z.uuid(),
  url: z.string(),
  alt: z.string(),
  storage_key: z.string(),
  created_at: z.string(),
});

export const mediaFormSchema = z.object({
  url: z.url("Ảnh không hợp lệ"),
  alt: z.string().trim().max(180),
  storageKey: z.string().trim().max(300),
});

export type SiteBlockFormInput = z.infer<typeof siteBlockFormSchema>;
