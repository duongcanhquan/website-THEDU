"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type IslandStep = {
  id: string;
  kicker: string;
  title: string;
  text: string;
  image: string;
  alt: string;
};

const cities = [
  { id: "north", name: "Đài Bắc", x: 122, y: 68 },
  { id: "middle", name: "Đài Trung", x: 74, y: 200 },
  { id: "east", name: "Hoa Liên", x: 148, y: 236 },
  { id: "south", name: "Cao Hùng", x: 82, y: 330 },
] as const;

function litCities(kicker: string): string[] {
  const name = kicker.toLowerCase();
  if (name.includes("hoa liên") || name.includes("núi")) return ["east"];
  if (name.includes("hồ")) return ["middle"];
  if (name.includes("trà") || name.includes("cửu phần") || name.includes("đền") || name.includes("chợ") || name.includes("đài bắc")) return ["north"];
  return ["north", "middle", "east", "south"];
}

function markerAt(kicker: string) {
  const name = kicker.toLowerCase();
  if (name.includes("hoa liên") || name.includes("núi")) return { x: 148, y: 236 };
  if (name.includes("hồ")) return { x: 96, y: 214 };
  if (name.includes("trà") || name.includes("cửu phần") || name.includes("đền") || name.includes("chợ") || name.includes("đài bắc")) return { x: 122, y: 68 };
  return { x: 108, y: 200 };
}

function IslandMap({ kicker, compact = false }: { kicker: string; compact?: boolean }) {
  const lit = new Set(litCities(kicker));
  const marker = markerAt(kicker);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <svg viewBox="20 0 170 440" role="img" aria-label="Sơ đồ đảo Đài Loan" className="h-full min-h-0 w-full flex-1">
        <g className="island-wave" fill="none" stroke="rgb(255 255 255 / 0.7)" strokeWidth="4" strokeLinecap="round">
          <path d="M-30 392 C 20 378, 70 406, 120 390 S 200 374, 270 396" />
          <path d="M-30 408 C 24 396, 78 422, 130 406 S 210 390, 280 412" />
        </g>
        <g className="island-float">
          <path
            d="M96 18 C124 14 146 40 144 72 C152 94 140 114 150 140 L158 196 L160 258 L150 318 L136 366 L118 404 L102 416 L88 392 L68 340 L50 286 L46 228 L56 168 L70 118 L66 74 L82 40 Z"
            fill="#bbf7d0"
            stroke="#14532d"
            strokeWidth="4"
          />
          <path d="M112 70 C132 112 142 164 136 220 C130 276 122 330 112 376 C100 322 94 264 102 206 C108 150 104 104 112 70 Z" fill="#166534" />
          <circle cx="42" cy="250" r="7" fill="#86efac" stroke="#14532d" strokeWidth="2" />
          <circle cx="28" cy="268" r="4" fill="#86efac" stroke="#14532d" strokeWidth="2" />
          {cities.map((city) => {
            const on = lit.size < cities.length && lit.has(city.id);
            return <circle key={city.id} cx={city.x} cy={city.y} r={on ? 9 : 6} fill={on ? "#f59e0b" : "#ffffff"} stroke="#14532d" strokeWidth="2" className={on ? "pin-live" : undefined} />;
          })}
          <circle cx={marker.x} cy={marker.y} r="12" fill="#1d4ed8" style={{ transition: "cx 700ms ease, cy 700ms ease" }} />
          <circle cx={marker.x} cy={marker.y} r="4" fill="#ffffff" style={{ transition: "cx 700ms ease, cy 700ms ease" }} />
        </g>
      </svg>
      <ul className={`flex flex-wrap justify-center gap-1.5 px-2 pb-2 ${compact ? "hidden" : ""}`}>
        {cities.map((city) => {
          const on = lit.size < cities.length && lit.has(city.id);
          return (
            <li key={city.id} className={`rounded-full px-2.5 py-1 text-xs font-semibold ${on ? "bg-amber-300 text-slate-950" : "bg-white/75 text-slate-700"}`}>
              {city.name}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function placeName(kicker: string) {
  const lit = litCities(kicker);
  if (lit.length === cities.length) return "Cả đảo";
  return cities.filter((city) => lit.includes(city.id)).map((city) => city.name).join(" · ");
}

export function IslandStory({ steps }: { steps: IslandStep[] }) {
  const [active, setActive] = useState(0);
  const [motionOk, setMotionOk] = useState(false);
  const current = steps[active] ?? steps[0];

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setMotionOk(!reduce.matches);
    syncMotion();
    reduce.addEventListener("change", syncMotion);

    const nodes = steps
      .map((step) => document.getElementById(step.id))
      .filter((node): node is HTMLElement => node !== null);
    if (nodes.length === 0) return () => reduce.removeEventListener("change", syncMotion);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
        if (!visible?.target) return;
        const index = nodes.indexOf(visible.target as HTMLElement);
        if (index >= 0) setActive(index);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.15, 0.4, 0.7] },
    );
    for (const node of nodes) observer.observe(node);
    return () => {
      observer.disconnect();
      reduce.removeEventListener("change", syncMotion);
    };
  }, [steps]);

  function showStep(index: number) {
    const step = steps[index];
    if (!step) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(step.id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  }

  if (!current) return null;

  return (
    <section id="dao" aria-label="Hành trình trên đảo Đài Loan" className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
      <div className="min-w-0">
        <div className="island-sea mx-auto mb-4 h-96 w-full max-w-sm overflow-hidden rounded-[1.5rem] lg:hidden">
          <IslandMap kicker="Đất nước" />
        </div>
        <div className="sticky top-20 z-10 mb-3 lg:hidden">
          <div className="caption-glass rounded-2xl px-2 py-2">
            <div className="flex items-center gap-2">
              <button type="button" className="size-11 shrink-0 rounded-full text-lg font-semibold text-slate-950 disabled:opacity-30" aria-label="Cảnh trước" disabled={active === 0} onClick={() => showStep(active - 1)}>
                ‹
              </button>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-950" aria-live="polite">
                  {active + 1}/{steps.length} · {current.kicker}
                </p>
                <div className="mt-1 flex gap-1" aria-hidden>
                  {steps.map((step, index) => (
                    <span key={step.id} className={`h-1 flex-1 rounded-full ${index <= active ? "bg-amber-400" : "bg-slate-300"}`} />
                  ))}
                </div>
              </div>
              <button type="button" className="size-11 shrink-0 rounded-full text-lg font-semibold text-slate-950 disabled:opacity-30" aria-label="Cảnh sau" disabled={active === steps.length - 1} onClick={() => showStep(active + 1)}>
                ›
              </button>
            </div>
          </div>
        </div>
        <nav aria-label="Chọn cảnh" className="mb-4 hidden flex-wrap gap-2 lg:flex">
          {steps.map((step, index) => (
            <button
              key={step.id}
              type="button"
              aria-current={index === active ? "step" : undefined}
              aria-label={`${index + 1}. ${step.kicker}`}
              className={`size-11 rounded-full text-sm font-semibold ${index === active ? "bg-amber-300 text-slate-950" : "bg-white/80 text-slate-700"}`}
              onClick={() => showStep(index)}
            >
              {index + 1}
            </button>
          ))}
        </nav>
        {steps.map((step, index) => (
          <article id={step.id} key={step.id} className="story-reveal story-step py-4">
            <div className="w-full">
              <Image
                src={step.image}
                alt={step.alt}
                width={1200}
                height={750}
                sizes="100vw"
                quality={70}
                loading={index === 0 ? "eager" : "lazy"}
                className="mb-4 aspect-[16/10] w-full rounded-[1.5rem] object-cover lg:hidden"
              />
              <div className={`rounded-[1.75rem] border bg-background/85 p-6 transition-opacity duration-500 md:p-8 ${index === active ? "border-[var(--path)]" : "border-border/60"} ${motionOk && index !== active ? "lg:opacity-40" : ""}`}>
                <p className="text-sm font-semibold tracking-wide text-[var(--path)] uppercase">
                  {String(index + 1).padStart(2, "0")} · {step.kicker}
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-3xl">{step.title}</h2>
                <p className="mt-4 text-base leading-8 text-foreground">{step.text}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="sticky top-24 hidden self-start lg:block">
        <div className="story-frame relative overflow-hidden rounded-[1.75rem] bg-[#082f49] shadow-xl">
          {steps.map((step, index) =>
            Math.abs(index - active) > 1 ? null : (
              <Image
                key={step.id}
                src={step.image}
                alt={index === active ? step.alt : ""}
                width={1200}
                height={900}
                sizes="40rem"
                quality={70}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${index === active ? "banner-drift opacity-100" : "opacity-0"}`}
              />
            ),
          )}
          <div className="absolute top-4 left-4 z-10 h-64 w-28 overflow-hidden rounded-2xl shadow-xl">
            <div className="island-sea h-full">
              <IslandMap kicker={current.kicker} compact />
            </div>
          </div>
          <div className="absolute inset-x-4 bottom-4 z-10">
            <div className="caption-glass rounded-2xl px-4 py-3">
              <div className="mb-2 flex gap-1" aria-hidden>
                {steps.map((step, index) => (
                  <span key={step.id} className={`h-1 flex-1 rounded-full ${index <= active ? "bg-amber-400" : "bg-slate-300"}`} />
                ))}
              </div>
              <p className="text-sm font-semibold text-sky-800">
                {active + 1} / {steps.length} · {current.kicker}
                {placeName(current.kicker) === current.kicker ? "" : ` · ${placeName(current.kicker)}`}
              </p>
              <p className="line-clamp-2 text-xl font-semibold text-balance text-slate-950">{current.title}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
