import { z } from "zod";

import { richTextIsEmpty } from "@/lib/html";

export const contentSchema = z
  .string()
  .refine((value) => !richTextIsEmpty(value), "Nội dung không được để trống");

export const thumbnailSchema = z
  .string()
  .trim()
  .refine((value) => value.length === 0 || value.startsWith("https://"), "Ảnh phải là liên kết https");
