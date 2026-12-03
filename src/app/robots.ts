import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/users", "/login", "/dang-nhap", "/dang-ky", "/quen-mat-khau"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: site.url,
  };
}
