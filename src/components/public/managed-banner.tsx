import { PageBanner } from "@/components/public/page-banner";
import { blocksFor, toSlides } from "@/lib/site-defaults";
import { listPublicBlocks } from "@/services/site-content";
import type { SitePage } from "@/types/site-content";

export async function ManagedBanner({ page }: { page: Extract<SitePage, "du-hoc" | "thuc-tap" | "viec-lam" | "cam-nang"> }) {
  const blocks = await listPublicBlocks(page);
  const heading = blocksFor(blocks, page, "heading")[0];
  const slides = toSlides(blocksFor(blocks, page, "banner"));
  const first = slides[0];
  if (!heading || !first) return null;

  return <PageBanner kicker={heading.kicker} title={heading.title} image={first.src} alt={first.alt} slides={slides} />;
}
