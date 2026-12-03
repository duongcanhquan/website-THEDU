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
  { src: photos.market, alt: "Quầy trà sữa trân châu tại chợ đêm Đài Bắc", label: "Chợ đêm" },
  { src: photos.dining, alt: "Phòng ăn nhà hàng, bàn đã đặt đĩa và ly", label: "Nhà hàng" },
  { src: photos.welder, alt: "Người đội mũ hàn, đang hàn kim loại", label: "Xưởng" },
  { src: photos.care, alt: "Người trẻ ngồi trò chuyện với một cụ bà", label: "Người già" },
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
    <section className="relative h-72 overflow-hidden rounded-[1.5rem] sm:h-80 sm:rounded-[1.75rem] lg:h-[min(28rem,calc(100svh-8rem))]">
      <MotionSlides slides={frames} index={show.index} priority className="absolute inset-0 h-full" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
      <SlideControls slides={frames} index={show.index} onSelect={show.setIndex} />
      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-6">
        <div className="caption-glass max-w-xl rounded-3xl px-5 py-4 sm:px-6 sm:py-5">
          <p className="text-sm font-semibold tracking-wide text-sky-800 uppercase">{kicker}</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{title}</h1>
          {current ? <p className="mt-2 text-base font-medium text-slate-800">{current.label}</p> : null}
        </div>
      </div>
    </section>
  );
}
