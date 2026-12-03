"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { PathStep } from "@/lib/path-stories";
import { cn } from "@/lib/utils";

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

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-start">
        <div className="flex min-w-0 flex-col gap-3">
          {steps.map((step, index) => (
            <article
              key={step.id}
              data-story-step
              data-story-index={index}
              className={cn(
                "story-step story-reveal rounded-lg border border-border bg-card p-4 shadow-sm sm:p-6",
                motionOk && index !== active && "lg:opacity-40",
              )}
            >
              <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wide text-[var(--path)] uppercase">
                {index + 1}. {step.kicker}
              </p>
              <h2 className="mt-1 text-lg font-semibold text-balance text-foreground">{step.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.text}</p>
              {step.points.length > 0 ? (
                <ul className="mt-3 flex flex-col gap-1 text-sm leading-6 text-foreground">
                  {step.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
              </div>
              {wide ? null : (
                <div className="relative mt-3 aspect-[16/10] overflow-hidden rounded-md">
                  <Image src={step.image} alt={step.alt} fill sizes="100vw" quality={70} loading={index === 0 ? "eager" : "lazy"} className="object-cover" />
                </div>
              )}
            </article>
          ))}
        </div>

        {wide ? (
        <div className="story-frame sticky top-24 overflow-hidden rounded-lg bg-[#082f49]">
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
