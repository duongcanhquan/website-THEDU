import Image from "next/image";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export type PathFact = {
  icon: LucideIcon;
  label: string;
  image: string;
  alt: string;
};

export function PathOpener({
  kicker,
  title,
  facts,
  film,
}: {
  kicker: string;
  title: string;
  facts: PathFact[];
  film?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-sm font-semibold tracking-wide text-[var(--path)] uppercase">{kicker}</p>
        <h1 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">{title}</h1>
      </div>
      <ul className="grid grid-cols-3 gap-2 sm:gap-3">
        {facts.map((fact, index) => (
          <li key={fact.label} className="relative overflow-hidden rounded-[1.25rem]">
            <Image
              src={fact.image}
              alt={fact.alt}
              width={800}
              height={600}
              sizes="(min-width: 640px) 30vw, 33vw"
              quality={70}
              {...(index === 0 ? { priority: true } : { loading: "lazy" as const })}
              className="banner-drift aspect-[4/5] w-full object-cover sm:aspect-[4/3]"
            />
            <div className="absolute inset-x-1.5 bottom-1.5 sm:inset-x-2 sm:bottom-2">
              <div className="caption-glass flex items-center gap-1.5 rounded-xl px-2 py-1.5 sm:gap-2 sm:px-3">
                <fact.icon className="size-4 shrink-0 text-sky-800 sm:size-5" aria-hidden />
                <span className="line-clamp-2 text-xs font-semibold leading-4 text-slate-950 sm:text-sm sm:leading-5">{fact.label}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {film}
    </div>
  );
}
