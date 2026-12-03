"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type StoryStep = {
  id: string;
  kicker: string;
  title: string;
  text: string;
  points?: string[];
  image: string;
  alt: string;
};

export function PathStory({ steps, label }: { steps: StoryStep[]; label: string }) {
  const [active, setActive] = useState(0);
  const current = steps[active] ?? steps[0];

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const nodes = steps
      .map((step) => document.getElementById(step.id))
      .filter((node): node is HTMLElement => node !== null);
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
        if (!visible?.target) return;
        const index = nodes.indexOf(visible.target as HTMLElement);
        if (index >= 0) setActive(index);
      },
      { rootMargin: "-30% 0px -40% 0px", threshold: [0.2, 0.55] },
    );
    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, [steps]);

  if (!current) return null;

  return (
    <section aria-label={label} className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8 xl:gap-10">
      <div className="min-w-0">
        {steps.map((step, index) => (
          <article id={step.id} key={step.id} className="story-reveal story-step py-4">
            <div className="w-full">
              <Image
                src={step.image}
                alt={step.alt}
                width={1400}
                height={900}
                className="mb-4 aspect-[16/10] w-full rounded-[1.5rem] object-cover lg:hidden"
              />
              <div className={`rounded-[1.75rem] border bg-background/80 p-6 md:p-8 ${index === active ? "border-[var(--path)]" : "border-border/60"}`}>
                <p className="text-sm font-semibold tracking-wide text-[var(--path)] uppercase">
                  {String(index + 1).padStart(2, "0")} · {step.kicker}
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-3xl">{step.title}</h2>
                <p className="mt-4 text-base leading-8 text-foreground">{step.text}</p>
                {step.points && step.points.length > 0 ? (
                <ul className="mt-4 flex flex-col gap-2">
                  {step.points.map((point) => (
                    <li key={point} className="text-base leading-7 text-foreground">
                      <span className="mr-2 text-[var(--path)]" aria-hidden>
                        ●
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="sticky top-24 hidden self-start lg:block">
        <div className="story-frame relative overflow-hidden rounded-[1.75rem]">
          {steps.map((step, index) => (
            <Image
              key={step.id}
              src={step.image}
              alt={index === active ? step.alt : ""}
              width={1400}
              height={1700}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${index === active ? "banner-drift opacity-100" : "opacity-0"}`}
            />
          ))}
          <div className="absolute inset-x-4 bottom-4">
            <div className="caption-glass rounded-2xl px-4 py-3">
              <p className="text-sm font-semibold text-sky-800">
                {active + 1} / {steps.length}
              </p>
              <p className="line-clamp-2 text-xl font-semibold text-balance text-slate-950">{current.title}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
