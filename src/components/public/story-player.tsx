"use client";

import { Player } from "@remotion/player";
import { useEffect, useState } from "react";

import { CompanyFilm, COMPANY_DURATION, PathsFilm, PATHS_DURATION, TaiwanFilm, TAIWAN_DURATION } from "@/remotion/films";

const films = {
  paths: { component: PathsFilm, durationInFrames: PATHS_DURATION, label: "Ba hướng tại Đài Loan" },
  taiwan: { component: TaiwanFilm, durationInFrames: TAIWAN_DURATION, label: "Câu chuyện Đài Loan" },
  company: { component: CompanyFilm, durationInFrames: COMPANY_DURATION, label: "Câu chuyện TH EDUINTERN" },
} as const;

export function StoryPlayer({ film }: { film: keyof typeof films }) {
  const selected = films[film];
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <figure className="relative aspect-video w-full overflow-hidden rounded-[1.25rem] border border-white/50 shadow-[0_18px_50px_rgb(15_39_68/14%)] sm:rounded-[1.75rem]">
      <Player
        component={selected.component}
        durationInFrames={selected.durationInFrames}
        compositionWidth={1280}
        compositionHeight={720}
        fps={30}
        autoPlay={!reduceMotion}
        loop
        controls
        clickToPlay
        initiallyMuted
        showVolumeControls={false}
        acknowledgeRemotionLicense
        style={{ width: "100%", height: "100%" }}
      />
      <figcaption className="sr-only">{selected.label}</figcaption>
    </figure>
  );
}
