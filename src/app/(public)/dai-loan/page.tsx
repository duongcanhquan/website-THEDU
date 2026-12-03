import type { Metadata } from "next";
import Link from "next/link";

import { LifeFilmPlayer, TaiwanFilmPlayer } from "@/components/public/film";
import { PathStory } from "@/components/public/path-story";
import { buttonVariants } from "@/components/ui/button";
import { blocksFor } from "@/lib/site-defaults";
import { listPublicBlocks } from "@/services/site-content";
import { cn } from "cn";

export const metadata: Metadata = {
  title: "Đài Loan",
  description: "Đất nước, thành phố, du học, thực tập và lao động tại Đài Loan.",
};

export default async function TaiwanPage() {
  const blocks = await listPublicBlocks("dai-loan");
  const heading = blocksFor(blocks, "dai-loan", "heading")[0];
  const beats = blocksFor(blocks, "dai-loan", "beat");
  const steps = beats.map((beat) => ({
    id: beat.id,
    kicker: beat.kicker,
    title: beat.title,
    text: beat.body,
    image: beat.image_url,
    alt: beat.image_alt || beat.title,
  }));
  const middle = Math.ceil(steps.length / 2);

  return (
    <main className="page-shell flex flex-col gap-8 py-3 sm:py-4 lg:gap-12">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold tracking-wide text-primary uppercase">{heading?.kicker || "Đài Loan"}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
          {heading?.title || "Đất nước để học, thực tập và đi làm"}
        </h1>
        {heading?.body ? <p className="mt-4 text-lg leading-8 text-foreground">{heading.body}</p> : null}
      </header>

      <div className="path-island flex flex-col gap-8 rounded-[1.75rem] px-3 py-6 sm:px-6 lg:gap-12 lg:px-8">
      <TaiwanFilmPlayer />
      <a href="#dao-loan" className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--path)]">
        Đọc câu chuyện
      </a>
      <div id="dao-loan">
        <PathStory steps={steps.slice(0, middle)} label="Đài Loan, phần đầu" />
      </div>
      <LifeFilmPlayer />
      <PathStory steps={steps.slice(middle)} label="Đài Loan, phần sau" />
      </div>

      <div className="glass flex flex-col gap-4 rounded-[1.75rem] p-6 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl text-lg leading-8 font-medium text-foreground">
          Du học là vào trường. Thực tập là làm thử trong doanh nghiệp. Lao động là đi làm theo hợp đồng đã ghi rõ lương và ngày về.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/du-hoc" className={cn(buttonVariants(), "h-11 px-5")}>
            Du học
          </Link>
          <Link href="/thuc-tap" className={cn(buttonVariants({ variant: "outline" }), "h-11 bg-white/80 px-5")}>
            Thực tập
          </Link>
          <Link href="/viec-lam" className={cn(buttonVariants({ variant: "outline" }), "h-11 bg-white/80 px-5")}>
            Lao động
          </Link>
        </div>
      </div>
    </main>
  );
}

