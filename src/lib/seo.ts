import type { Metadata } from "next";

import { isAllowedImageUrl } from "@/lib/image-hosts";
import { site } from "@/lib/site";

export function absoluteUrl(path: string): string {
  const base = site.url.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function shortText(value: string, max = 160): string {
  const clean = value.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trim()}…`;
}

export function shareMetadata(input: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const description = shortText(input.description);
  const image = input.image && isAllowedImageUrl(input.image) ? input.image : undefined;
  const images = image
    ? [{ url: image, width: 1600, height: 900, alt: input.title }]
    : undefined;

  return {
    title: input.title,
    description,
    alternates: { canonical: input.path },
    openGraph: {
      title: input.title,
      description,
      url: input.path,
      siteName: site.name,
      locale: "vi_VN",
      type: "article",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description,
      images: image ? [image] : undefined,
    },
  };
}
