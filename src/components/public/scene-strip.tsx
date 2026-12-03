"use client";

import { MotionSlides, SlideControls, useSlideShow, type MotionSlide } from "@/components/public/motion-slides";
import { photos } from "@/components/public/photos";

const slides: MotionSlide[] = [
  { src: photos.classroom, alt: "Giảng đường có sinh viên", label: "Lớp tiếng Hoa" },
  { src: photos.intern, alt: "Nhóm thực tập trao đổi quanh bàn", label: "Buổi thực tập" },
  { src: photos.care, alt: "Môi trường chăm sóc", label: "Ca chăm sóc" },
  { src: photos.study, alt: "Bàn học với sổ và máy tính", label: "Soạn hồ sơ" },
];

export function SceneStrip() {
  const show = useSlideShow(slides.length, 4000);
  const current = slides[show.index];

  return (
    <section aria-label="Cảnh đang đổi" className="relative h-56 overflow-hidden rounded-[1.5rem] sm:h-72 sm:rounded-[1.75rem]">
      <MotionSlides slides={slides} index={show.index} className="absolute inset-0 h-full" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/55 to-transparent" />
      <SlideControls
        slides={slides}
        index={show.index}
        paused={show.paused || show.reduceMotion}
        onSelect={show.setIndex}
        onToggle={() => show.setPaused((value) => !value)}
      />
      <div className="absolute inset-x-3 bottom-3 sm:inset-x-auto sm:bottom-5 sm:left-5">
        <div className="glass rounded-2xl px-4 py-3">
          <p className="text-xs font-medium text-primary">Cảnh tiếp theo</p>
          <p className="text-lg font-semibold text-foreground">{current?.label}</p>
        </div>
      </div>
    </section>
  );
}
