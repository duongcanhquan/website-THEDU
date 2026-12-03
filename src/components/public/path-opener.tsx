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
      <ul className="grid grid-cols-3 gap-3">
        {facts.map((fact, index) => (
          <li key={fact.label} className="min-w-0">
            <div className={["overflow-hidden rounded-t-[1.5rem] rounded-b-md", "overflow-hidden rounded-[1.5rem]", "overflow-hidden rounded-t-md rounded-b-[1.5rem]"][index % 3]}>
              <Image
                src={fact.image}
                alt={fact.alt}
                width={800}
                height={480}
                sizes="(min-width: 640px) 30vw, 33vw"
                quality={70}
                {...(index === 0 ? { priority: true } : { loading: "lazy" as const })}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <p className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-sm font-semibold leading-5 text-slate-950">
              <fact.icon className="size-4 shrink-0 text-[var(--path)]" aria-hidden />
              <span>{fact.label}</span>
            </p>
          </li>
        ))}
      </ul>
      {film}
    </div>
  );
}
