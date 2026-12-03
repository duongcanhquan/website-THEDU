import type { PathCard, PathNote } from "@/lib/path-stories";

export function PathNotes({ notes }: { notes: PathNote[] }) {
  return (
    <div className="flex flex-col gap-4">
      {notes.map((note, index) => (
        <article key={note.title} className="rounded-[1.75rem] border border-border/60 bg-background/80 p-6 md:p-8">
          <p className="text-sm font-semibold tracking-wide text-[var(--path)] uppercase">
            {String(index + 1).padStart(2, "0")} · {note.kicker}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-3xl">{note.title}</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-foreground">{note.text}</p>
          <ul className="mt-4 grid gap-2 md:grid-cols-3">
            {note.points.map((point) => (
              <li key={point} className="rounded-2xl bg-background px-4 py-3 text-base leading-7 text-foreground">
                {point}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function PathCards({ title, intro, cards }: { title: string; intro: string; cards: PathCard[] }) {
  return (
    <section className="flex flex-col gap-4">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h2>
        <p className="mt-2 text-base leading-8 text-foreground">{intro}</p>
      </div>
      <ul className={cards.length > 3 ? "grid gap-3 md:grid-cols-2" : "grid gap-3 md:grid-cols-3"}>
        {cards.map((card) => (
          <li key={card.title} className="rounded-[1.5rem] border border-border/60 bg-background/80 p-5">
            <h3 className="text-lg font-semibold text-foreground">{card.title}</h3>
            <p className="mt-2 text-base leading-7 text-foreground">{card.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
