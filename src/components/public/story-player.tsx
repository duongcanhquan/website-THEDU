"use client";

import { Player } from "@remotion/player";
import { useEffect, useState } from "react";

import { site } from "@/lib/site";

import {
  CompanyFilm,
  COMPANY_DURATION,
  InternFilm,
  INTERN_DURATION,
  LifeFilm,
  LIFE_DURATION,
  PathsFilm,
  PATHS_DURATION,
  StudyFilm,
  STUDY_DURATION,
  TaiwanFilm,
  TAIWAN_DURATION,
  WorkFilm,
  WORK_DURATION,
} from "@/remotion/films";

const films = {
  paths: { component: PathsFilm, durationInFrames: PATHS_DURATION, label: "Du học, thực tập và lao động tại Đài Loan" },
  taiwan: { component: TaiwanFilm, durationInFrames: TAIWAN_DURATION, label: "Câu chuyện Đài Loan" },
  life: { component: LifeFilm, durationInFrames: LIFE_DURATION, label: "Một ngày tại Đài Loan" },
  study: { component: StudyFilm, durationInFrames: STUDY_DURATION, label: "Lộ trình du học Đài Loan" },
  intern: { component: InternFilm, durationInFrames: INTERN_DURATION, label: "Lộ trình thực tập Đài Loan" },
  work: { component: WorkFilm, durationInFrames: WORK_DURATION, label: "Lộ trình lao động Đài Loan" },
  company: { component: CompanyFilm, durationInFrames: COMPANY_DURATION, label: `Câu chuyện ${site.name}` },
} as const;

export function StoryPlayer({ film }: { film: keyof typeof films }) {
  const selected = films[film];
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <figure className="film-stage relative mx-auto aspect-video overflow-hidden rounded-[1.25rem] border border-white/50 shadow-[0_18px_50px_rgb(15_39_68/14%)] sm:rounded-[1.75rem]">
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
