"use client";

import { photos } from "@/components/public/photos";
import { MotionSlides, SlideControls, useSlideShow, type MotionSlide } from "@/components/public/motion-slides";

type PageBannerProps = {
  kicker: string;
  title: string;
  image: string;
  alt: string;
  slides?: MotionSlide[];
};

const companions: MotionSlide[] = [
  { src: photos.taipei, alt: "Đài Bắc 101 dưới trời hoàng hôn", label: "Đài Bắc" },
  { src: photos.skyline, alt: "Đài Bắc 101 giữa các tòa nhà", label: "Tháp 101" },
  { src: photos.students, alt: "Sinh viên trên khuôn viên", label: "Du học" },
  { src: photos.work, alt: "Kỹ thuật viên trong xưởng", label: "Lao động" },
];

function buildSlides(image: string, alt: string, title: string, slides?: MotionSlide[]) {
  const source = slides && slides.length > 0 ? slides : [{ src: image, alt, label: title }, ...companions];
  const unique: MotionSlide[] = [];
  for (const slide of source) {
    if (!slide.src || unique.some((item) => item.src === slide.src)) continue;
    unique.push(slide);
  }
  return unique.slice(0, 4);
}

export function PageBanner({ kicker, title, image, alt, slides }: PageBannerProps) {
  const frames = buildSlides(image, alt, title, slides);
  const show = useSlideShow(frames.length);
  const current = frames[show.index];

  return (
    <section className="relative h-72 overflow-hidden rounded-[1.5rem] sm:h-80 sm:rounded-[1.75rem] lg:h-[28rem]">
      <MotionSlides slides={frames} index={show.index} priority className="absolute inset-0 h-full" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
      <SlideControls
        slides={frames}
        index={show.index}
        paused={show.paused || show.reduceMotion}
        onSelect={show.setIndex}
        onToggle={() => show.setPaused((value) => !value)}
      />
      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-6">
        <div className="glass max-w-xl rounded-3xl px-5 py-4 sm:px-6 sm:py-5">
          <p className="text-sm font-medium text-primary">{kicker}</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h1>
          {current ? <p className="mt-2 text-sm text-muted-foreground">{current.label}</p> : null}
        </div>
      </div>
    </section>
  );
}
