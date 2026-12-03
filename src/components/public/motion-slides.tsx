"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { cn } from "cn";

export type MotionSlide = {
  src: string;
  alt: string;
  label: string;
};

export function useSlideShow(count: number, interval = 4800) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (reduceMotion || paused || count < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, interval);
    return () => window.clearInterval(timer);
  }, [count, interval, paused, reduceMotion]);

  return { index, setIndex, paused, setPaused, reduceMotion };
}

export function MotionSlides({
  slides,
  index,
  className,
  priority = false,
}: {
  slides: MotionSlide[];
  index: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {slides.map((slide, slideIndex) => (
        <Image
          key={`${slide.src}-${slideIndex}`}
          src={slide.src}
          alt={slideIndex === index ? slide.alt : ""}
          fill
          sizes="(min-width: 1024px) 80rem, 100vw"
          quality={70}
          priority={priority && slideIndex === 0}
          className={cn(
            "absolute inset-0 h-full w-full object-cover object-[center_40%] transition-opacity duration-700",
            slideIndex === index ? "banner-drift opacity-100" : "opacity-0",
          )}
        />
      ))}
    </div>
  );
}

export function SlideControls({
  slides,
  index,
  onSelect,
}: {
  slides: MotionSlide[];
  index: number;
  onSelect: (index: number) => void;
}) {
  if (slides.length < 2) return null;

  return (
    <div className="absolute top-3 right-3 z-20 flex items-center">
      {slides.map((slide, slideIndex) => (
        <button
          key={slide.src}
          type="button"
          aria-label={slide.label}
          aria-current={slideIndex === index ? "true" : undefined}
          onClick={() => onSelect(slideIndex)}
          className="grid size-11 cursor-pointer place-items-center rounded-full focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white"
        >
          <span
            className={cn(
              "h-2.5 rounded-full bg-white shadow-sm transition-[width] duration-300",
              slideIndex === index ? "w-7" : "w-2.5 opacity-80",
            )}
          />
        </button>
      ))}
    </div>
  );
}
