import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { FrameFilmPlayer } from "@/components/public/film";
import { ScrollStory } from "@/components/public/scroll-story";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { blocksFor } from "@/lib/site-defaults";
import { openingLine } from "@/lib/path-stories";
import { listPublicBlocks } from "@/services/site-content";
import { cn } from "cn";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: `${site.legalName} đồng hành thực tập tại Đài Loan và Singapore. Giám đốc là bà ${site.director}.`,
  openGraph: {
    title: `Giới thiệu | ${site.name}`,
    description: site.description,
  },
};

export default async function AboutPage() {
  const blocks = await listPublicBlocks("gioi-thieu");
  const heading = blocksFor(blocks, "gioi-thieu", "heading")[0];
  const banner = blocksFor(blocks, "gioi-thieu", "banner").find((block) => block.image_url);
  const filmTints = ["rgba(8,47,73,0.75)", "rgba(3,105,161,0.78)", "rgba(180,83,9,0.76)", "rgba(15,118,110,0.78)"];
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
        {heading?.title || "Đồng hành cùng sinh viên ra thực tập"}
      </h1>
      <dl className="glass mt-6 grid gap-4 rounded-[1.5rem] px-4 py-5 sm:grid-cols-2 sm:rounded-[1.75rem] sm:px-6 lg:grid-cols-4">
        <div>
          <dt className="text-sm text-muted-foreground">Công ty</dt>
          <dd className="mt-1 font-medium text-foreground">{site.legalName}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Giám đốc</dt>
          <dd className="mt-1 font-medium text-foreground">{site.director}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Trụ sở</dt>
          <dd className="mt-1 font-medium text-foreground">{site.address}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Điện thoại</dt>
          <dd className="mt-1 font-medium text-foreground">
            <a className="inline-flex min-h-11 items-center hover:underline" href={site.phoneHref}>
              {site.phone}
            </a>
          </dd>
        </div>
      </dl>
      {banner ? (
        <Image
          src={banner.image_url}
          alt={banner.image_alt || banner.title}
          width={1942}
          height={809}
          className="mt-6 h-auto w-full rounded-[1.5rem] sm:rounded-[1.75rem]"
          priority
        />
      ) : null}
      <div className="mt-6">
        <FrameFilmPlayer
          label={heading?.title || "Giới thiệu"}
          frames={beats.flatMap((beat, index) =>
            beat.image
              ? [{
                  src: beat.image,
                  kicker: beat.kicker,
                  title: beat.title,
                  line: openingLine(beat.text),
                  tint: filmTints[index % filmTints.length] ?? filmTints[0],
                }]
              : [],
          )}
        />
      </div>
      <ScrollStory beats={beats} />
      <div className="mb-10 flex flex-wrap gap-3">
        <Link href="/tin-tuc/thuc-tap-khach-san-dai-loan" className={cn(buttonVariants(), "h-11 px-5")}>
          Đọc tin An Ninh Thủ Đô
        </Link>
        <Link href="/dai-loan" className={cn(buttonVariants({ variant: "outline" }), "h-11 bg-white/80 px-5")}>
          Xem Đài Loan
        </Link>
      </div>
    </main>
  );
}
