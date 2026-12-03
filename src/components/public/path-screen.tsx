import type { LucideIcon } from "lucide-react";

import { FrameFilmPlayer } from "@/components/public/film";
import { PathOpener } from "@/components/public/path-opener";
import { PathStory } from "@/components/public/path-story";
import { chaptersOf, openingLine, type PathStep } from "@/lib/path-stories";

const tints = ["rgba(8,47,73,0.75)", "rgba(3,105,161,0.78)", "rgba(180,83,9,0.76)", "rgba(15,118,110,0.78)"];

export function PathScreen({
  wash,
  kicker,
  title,
  cards,
  steps,
  icons,
}: {
  wash: string;
  kicker: string;
  title: string;
  cards: { title: string; image_url: string; image_alt: string }[];
  steps: PathStep[];
  icons: LucideIcon[];
}) {
  const chapters = chaptersOf(steps);

  return (
    <div className={`${wash} flex flex-col gap-8 rounded-[1.75rem] px-3 py-6 sm:px-6 lg:px-8`}>
      <PathOpener
        kicker={kicker}
        title={title}
        facts={cards.flatMap((card, index) => {
          const icon = icons[index % icons.length];
          if (!icon || !card.image_url) return [];
          return [{ icon, label: card.title, image: card.image_url, alt: card.image_alt || card.title }];
        })}
      />
      {chapters.map((chapter, index) => (
        <div key={chapter[0]?.id ?? index} className="flex flex-col gap-8">
          <FrameFilmPlayer
            label={chapter[0]?.title ?? title}
            frames={chapter.map((step, frameIndex) => ({
              src: step.image,
              kicker: step.kicker,
              title: step.title,
              line: openingLine(step.text),
              tint: tints[(index + frameIndex) % tints.length] ?? tints[0],
            }))}
          />
          <PathStory steps={chapter} label={chapter[0]?.kicker ?? title} />
        </div>
      ))}
    </div>
  );
}
