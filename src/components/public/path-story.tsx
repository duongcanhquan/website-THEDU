"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { PathStep } from "@/lib/path-stories";
import { cn } from "@/lib/utils";

const noteShapes = [
  "rounded-tl-[2rem] rounded-tr-lg rounded-br-[2.5rem] rounded-bl-lg",
  "rounded-tl-lg rounded-tr-[2.5rem] rounded-br-lg rounded-bl-[2rem]",
  "rounded-tl-[2.5rem] rounded-tr-lg rounded-br-lg rounded-bl-[2rem]",
];

function noteShape(index: number): string {
  return noteShapes[index % noteShapes.length] ?? noteShapes[0];
}

export function PathStory({ steps, label }: { steps: PathStep[]; label: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [motionOk, setMotionOk] = useState(false);
  const [wide, setWide] = useState(false);
  const scene = steps[active] ?? steps[0];

  useEffect(() => {
    const wideQuery = window.matchMedia("(min-width: 1024px)");
    const syncWide = () => setWide(wideQuery.matches);
    syncWide();
    wideQuery.addEventListener("change", syncWide);
    return () => wideQuery.removeEventListener("change", syncWide);
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotionOk(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-story-step]"));
    if (nodes.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = Number(visible.target.getAttribute("data-story-index"));
        if (!Number.isNaN(index)) setActive(index);
      },
      { rootMargin: "-28% 0px -42% 0px", threshold: [0.35, 0.6] },
    );
    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, [steps]);

  function go(index: number) {
    const node = rootRef.current?.querySelector<HTMLElement>(`[data-story-index="${index}"]`);
    node?.scrollIntoView({ behavior: motionOk ? "smooth" : "auto", block: "center" });
  }

  if (!scene) return null;

  return (
    <div ref={rootRef} className="relative">
      <div className="sticky top-16 z-20 -mx-4 mb-3 border-b border-white/10 bg-[#082f49]/95 px-4 py-2 text-white backdrop-blur lg:hidden">
        <div className="flex items-center gap-2">
          <button type="button" className="size-11 shrink-0 rounded-md text-sm font-semibold disabled:opacity-40" onClick={() => go(Math.max(0, active - 1))} disabled={active === 0} aria-label="Cảnh trước">
            Trước
          </button>
          <p className="min-w-0 flex-1 truncate text-center text-sm font-semibold" aria-live="polite">
            {active + 1}/{steps.length} · {scene.kicker}
          </p>
          <button type="button" className="size-11 shrink-0 rounded-md text-sm font-semibold disabled:opacity-40" onClick={() => go(Math.min(steps.length - 1, active + 1))} disabled={active === steps.length - 1} aria-label="Cảnh sau">
            Sau
          </button>
        </div>
        <div className="mt-1 flex gap-1" aria-hidden="true">
          {steps.map((step, index) => (
            <span key={step.id} className={cn("h-1 flex-1 rounded-full", index === active ? "bg-white" : "bg-white/25")} />
          ))}
        </div>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)]">
        <div className="flex min-w-0 flex-col gap-3">
          {steps.map((step, index) => (
            <article
              key={step.id}
              data-story-step
              data-story-index={index}
              className={cn(
                "path-note story-reveal relative scroll-mt-28 bg-[color-mix(in_srgb,var(--path)_16%,white)] px-5 py-4 text-foreground sm:px-6 sm:py-5",
                noteShape(index),
                motionOk && index !== active && "lg:opacity-50",
              )}
            >
              <div className="min-w-0">
                <p className="flex items-center gap-2.5 text-base font-bold text-[var(--path)]">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--path)] text-base text-white">{index + 1}</span>
                  {step.kicker}
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{step.title}</h2>
                <p className="mt-2 text-lg leading-8">{step.text}</p>
                {step.points.length > 0 ? (
                  <ul className="mt-3 flex flex-col gap-1.5 text-lg leading-7">
                    {step.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-2.5 size-2 shrink-0 rounded-full bg-[var(--path)]" aria-hidden />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              {wide ? null : (
                <div className={cn("relative mt-3 aspect-[2/1] overflow-hidden", noteShape(index))}>
                  <Image src={step.image} alt={step.alt} fill sizes="100vw" quality={70} loading={index === 0 ? "eager" : "lazy"} className="object-cover" />
                </div>
              )}
            </article>
          ))}
        </div>

        {wide ? (
        <div className="sticky top-24 aspect-[4/3] w-full overflow-hidden rounded-[2rem] rounded-bl-md bg-[#082f49] shadow-[0_16px_40px_rgb(15_39_68/18%)]">
          <div className="absolute inset-x-3 top-3 z-10 flex flex-wrap gap-1.5">
            {steps.map((step, index) => (
              <button
                key={step.id}
                type="button"
                onClick={() => go(index)}
                aria-current={index === active ? "step" : undefined}
                aria-label={`${index + 1}. ${step.kicker}`}
                className={cn(
                  "size-11 rounded-md text-sm font-semibold",
                  index === active ? "bg-white text-[#082f49]" : "bg-black/40 text-white",
                )}
              >
                {index + 1}
              </button>
            ))}
          </div>
          {steps.map((step, index) =>
            Math.abs(index - active) > 1 ? null : (
              <Image
                key={step.id}
                src={step.image}
                alt={step.alt}
                fill
                sizes="40rem"
                quality={70}
                className={cn(
                  "object-cover transition-opacity duration-700",
                  index === active ? "banner-drift opacity-100" : "opacity-0",
                )}
              />
            ),
          )}
          <div className="caption-glass absolute inset-x-0 bottom-0 p-4 text-white">
            <p className="text-xs font-semibold tracking-wide uppercase">
              {label} · {active + 1}/{steps.length}
            </p>
            <p className="mt-1 text-base font-semibold text-balance">{scene.title}</p>
          </div>
        </div>
        ) : null}
      </div>
    </div>
  );
}
