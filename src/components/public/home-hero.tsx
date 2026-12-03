"use client";

import Link from "next/link";

import { MotionSlides, SlideControls, useSlideShow, type MotionSlide } from "@/components/public/motion-slides";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "cn";

export function HomeHero({ slides }: { slides: MotionSlide[] }) {
  const show = useSlideShow(Math.max(slides.length, 1), 5200);
  const current = slides[show.index];

  return (
    <section className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] lg:h-[clamp(32rem,calc(100svh-6.25rem),42rem)]">
      {slides.length > 0 ? (
        <MotionSlides
          slides={slides}
          index={show.index}
          priority
          className="aspect-[4/3] sm:aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
        />
      ) : null}
      <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-slate-950/75 via-slate-950/20 to-transparent lg:block" />
      <SlideControls slides={slides} index={show.index} onSelect={show.setIndex} />
      <div className="p-3 sm:p-4 lg:absolute lg:right-auto lg:bottom-8 lg:left-8 lg:w-[min(34rem,44%)] lg:p-0">
        <div className="caption-glass rounded-[1.5rem] p-5 sm:rounded-[1.75rem] lg:p-8">
          <span className="block h-1.5 w-14 rounded-full bg-amber-400" />
          <p className="mt-4 text-sm font-semibold tracking-wide text-sky-800 uppercase">{site.name} · {current?.label}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance text-slate-950 sm:text-4xl xl:text-5xl">
            Du học, thực tập và lao động tại Đài Loan
          </h1>
          <p className="mt-3 text-base leading-7 text-slate-800">
            Tư vấn trường, chỗ thực tập và hợp đồng lao động. Hồ sơ, học phí và điều kiện được ghi rõ trước khi đi.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/dai-loan" className={cn(buttonVariants(), "h-11 px-5")}>
              Khám phá Đài Loan
            </Link>
            <Link href="/gioi-thieu" className={cn(buttonVariants({ variant: "outline" }), "h-11 bg-white/80 px-5")}>
              Về {site.name}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
