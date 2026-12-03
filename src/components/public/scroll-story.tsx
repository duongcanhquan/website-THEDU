"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type StoryBeat = {
  id: string;
  kicker: string;
  title: string;
  text: string;
  image: string;
  alt: string;
};

export function ScrollStory({ beats }: { beats: StoryBeat[] }) {
  const [active, setActive] = useState(0);
  const current = beats[active] ?? beats[0];

  useEffect(() => {
    const nodes = beats
      .map((beat) => document.getElementById(beat.id))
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
      { rootMargin: "-35% 0px -40% 0px", threshold: [0.25, 0.6] },
    );

    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, [beats]);

  if (!current) return null;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[0.92fr_1.08fr]">
      <div>
        {beats.map((beat) => (
          <article id={beat.id} key={beat.id} className="py-4 lg:flex lg:min-h-[68vh] lg:items-center">
            <div className="w-full">
              <Image
                src={beat.image}
                alt={beat.alt}
                width={1400}
                height={900}
                className="banner-drift mb-4 aspect-[16/10] w-full rounded-[1.5rem] object-cover lg:hidden"
              />
              <div className="glass rounded-[1.75rem] p-6 md:p-8">
                <p className="text-sm font-medium text-primary">{beat.kicker}</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">{beat.title}</h2>
                <p className="mt-3 text-base leading-7 text-muted-foreground">{beat.text}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="sticky top-24 hidden lg:block">
        <div className="relative overflow-hidden rounded-[1.75rem]">
          {beats.map((beat, index) => (
            <Image
              key={beat.id}
              src={beat.image}
              alt={index === active ? beat.alt : ""}
              width={1400}
              height={1700}
              className={
                index === 0
                  ? "banner-drift aspect-[4/5] w-full object-cover"
                  : "absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
              }
              style={{ opacity: index === active ? 1 : 0 }}
            />
          ))}
          <div className="absolute inset-x-4 bottom-4">
            <div className="glass rounded-2xl px-4 py-3">
              <p className="text-xs font-medium text-primary">{current.kicker}</p>
              <p className="text-lg font-semibold text-foreground">{current.title}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
