"use client";

import Link from "next/link";

import { MotionSlides, SlideControls, useSlideShow, type MotionSlide } from "@/components/public/motion-slides";
import { photos } from "@/components/public/photos";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

const slides: MotionSlide[] = [
  { src: photos.taipei, alt: "Đài Bắc 101 dưới trời hoàng hôn", label: "Đài Bắc lúc chiều" },
  { src: photos.skyline, alt: "Đài Bắc 101 giữa các tòa nhà", label: "Tháp 101" },
  { src: photos.students, alt: "Sinh viên trên khuôn viên", label: "Du học" },
  { src: photos.intern, alt: "Nhóm thực tập trao đổi quanh bàn", label: "Thực tập" },
  { src: photos.work, alt: "Kỹ thuật viên trong xưởng", label: "Lao động" },
];

export function HomeHero() {
  const show = useSlideShow(slides.length, 5200);
  const current = slides[show.index];

  return (
    <section className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] lg:h-[calc(100svh-6.25rem)] lg:min-h-[40rem] lg:max-h-[56rem]">
      <MotionSlides
        slides={slides}
        index={show.index}
        priority
        className="aspect-[4/3] sm:aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
      />
      <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-slate-950/75 via-slate-950/20 to-transparent lg:block" />
      <SlideControls
        slides={slides}
        index={show.index}
        paused={show.paused || show.reduceMotion}
        onSelect={show.setIndex}
        onToggle={() => show.setPaused((value) => !value)}
      />
      <div className="p-3 sm:p-4 lg:absolute lg:right-auto lg:bottom-8 lg:left-8 lg:w-[min(36rem,40%)] lg:p-0">
        <div className="glass rounded-[1.5rem] p-5 sm:rounded-[1.75rem] lg:p-8">
          <span className="block h-1 w-12 rounded-full bg-amber-400" />
          <p className="mt-4 text-sm font-medium text-primary">TH EDUINTERN · {current?.label}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground lg:text-5xl">
            Du học, thực tập và lao động tại Đài Loan
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Một nước. Ba hướng. Ảnh đổi theo từng cảnh.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/dai-loan" className={cn(buttonVariants(), "h-11 px-5")}>
              Khám phá Đài Loan
            </Link>
            <Link href="/gioi-thieu" className={cn(buttonVariants({ variant: "outline" }), "h-11 bg-white/80 px-5")}>
              Về TH EDUINTERN
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
