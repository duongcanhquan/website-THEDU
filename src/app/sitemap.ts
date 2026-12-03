import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo";
import { listOpenJobs } from "@/services/jobs";
import { listPublishedPosts } from "@/services/posts";
import { listPublishedPrograms } from "@/services/programs";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [programs, jobs, posts] = await Promise.all([
    listPublishedPrograms(),
    listOpenJobs(),
    listPublishedPosts(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = ["/", "/dai-loan", "/du-hoc", "/thuc-tap", "/viec-lam", "/tin-tuc", "/lien-he", "/gioi-thieu"].map(
    (path) => ({
      url: absoluteUrl(path),
      changeFrequency: path === "/" ? "weekly" : "daily",
      priority: path === "/" ? 1 : 0.8,
    }),
  );

  return [
    ...staticRoutes,
    ...programs.map((program) => ({
      url: absoluteUrl(`/du-hoc/${program.slug}`),
      lastModified: new Date(program.created_at),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...jobs.map((job) => ({
      url: absoluteUrl(`/viec-lam/${job.slug}`),
      lastModified: new Date(job.created_at),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/tin-tuc/${post.slug}`),
      lastModified: new Date(post.published_at ?? post.created_at),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
