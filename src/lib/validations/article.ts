import { z } from "zod";

import type { Article } from "@/types/article";

const articleRowSchema = z.object({
  id: z.string(),
  title: z.string(),
  excerpt: z.string().nullable(),
  published_at: z.string().nullable(),
});

export function parseArticles(input: unknown): Article[] {
  const parsed = z.array(articleRowSchema).safeParse(input);
  if (!parsed.success) return [];
  return parsed.data.map((row) => ({
    id: row.id,
    title: row.title,
    excerpt: row.excerpt ?? "",
    publishedAt: row.published_at,
  }));
}
