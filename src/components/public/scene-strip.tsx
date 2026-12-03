"use client";

import { MotionSlides, SlideControls, useSlideShow, type MotionSlide } from "@/components/public/motion-slides";

export function SceneStrip({ slides }: { slides: MotionSlide[] }) {
  const show = useSlideShow(Math.max(slides.length, 1), 4000);
  const current = slides[show.index];

  return (
    <section aria-label="Cảnh đang đổi" className="relative h-56 overflow-hidden rounded-[1.5rem] sm:h-72 sm:rounded-[1.75rem]">
      <MotionSlides slides={slides} index={show.index} className="absolute inset-0 h-full" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
      <SlideControls slides={slides} index={show.index} onSelect={show.setIndex} />
      <div className="absolute inset-x-3 bottom-3 sm:inset-x-auto sm:bottom-5 sm:left-5">
        <div className="caption-glass rounded-2xl px-5 py-4">
          <p className="text-2xl font-semibold text-slate-950">{current?.label}</p>
        </div>
      </div>
    </section>
  );
}
