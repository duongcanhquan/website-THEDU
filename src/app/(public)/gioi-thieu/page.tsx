import type { Metadata } from "next";
import Link from "next/link";

import { CompanyFilmPlayer } from "@/components/public/film";
import { ScrollStory } from "@/components/public/scroll-story";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { blocksFor } from "@/lib/site-defaults";
import { listPublicBlocks } from "@/services/site-content";
import { cn } from "cn";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: "TH EDUINTERN tư vấn du học, thực tập và lao động tại Đài Loan.",
  openGraph: {
    title: `Giới thiệu | ${site.name}`,
    description: site.description,
  },
};

export default async function AboutPage() {
  const blocks = await listPublicBlocks("gioi-thieu");
  const heading = blocksFor(blocks, "gioi-thieu", "heading")[0];
  const beats = blocksFor(blocks, "gioi-thieu", "beat").map((block) => ({
    id: block.id,
    kicker: block.kicker,
    title: block.title,
    text: block.body,
    image: block.image_url,
    alt: block.image_alt || block.title,
  }));

  return (
    <main className="page-shell py-3 sm:py-4">
      <p className="text-sm font-medium text-primary">{heading?.kicker || site.name}</p>
      <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
        {heading?.title || "Người dẫn đường sang Đài Loan"}
      </h1>
      <div className="mt-6">
        <CompanyFilmPlayer />
      </div>
      <ScrollStory beats={beats} />
      <div className="mb-10">
        <Link href="/dai-loan" className={cn(buttonVariants(), "h-11 px-5")}>
          Xem Đài Loan
        </Link>
      </div>
    </main>
  );
}
