"use client";

import { Player } from "@remotion/player";
import { useEffect, useState } from "react";

import { site } from "@/lib/site";

import {
  FRAME_LENGTH,
  FrameReel,
  type ReelFrame,
  CompanyFilm,
  COMPANY_DURATION,
  InternAfterFilm,
  INTERN_AFTER_DURATION,
  InternFilm,
  INTERN_DURATION,
  InternPlaceFilm,
  INTERN_PLACE_DURATION,
  LifeFilm,
  LIFE_DURATION,
  PathsFilm,
  PATHS_DURATION,
  StudyFileFilm,
  STUDY_FILE_DURATION,
  StudyFilm,
  STUDY_DURATION,
  StudyLevelFilm,
  STUDY_LEVEL_DURATION,
  TaiwanFilm,
  TAIWAN_DURATION,
  WorkDayFilm,
  WORK_DAY_DURATION,
  WorkFilm,
  WORK_DURATION,
  WorkJobFilm,
  WORK_JOB_DURATION,
} from "@/remotion/films";

const films = {
  paths: { component: PathsFilm, durationInFrames: PATHS_DURATION, label: "Du học, thực tập và lao động tại Đài Loan" },
  taiwan: { component: TaiwanFilm, durationInFrames: TAIWAN_DURATION, label: "Câu chuyện Đài Loan" },
  life: { component: LifeFilm, durationInFrames: LIFE_DURATION, label: "Một ngày tại Đài Loan" },
  study: { component: StudyFilm, durationInFrames: STUDY_DURATION, label: "Vì sao học ở Đài Loan" },
  "study-level": { component: StudyLevelFilm, durationInFrames: STUDY_LEVEL_DURATION, label: "Hoa ngữ, nghề và đại học" },
  "study-file": { component: StudyFileFilm, durationInFrames: STUDY_FILE_DURATION, label: "Chi phí và hồ sơ du học" },
  intern: { component: InternFilm, durationInFrames: INTERN_DURATION, label: "Thực tập khác lao động" },
  "intern-place": { component: InternPlaceFilm, durationInFrames: INTERN_PLACE_DURATION, label: "Khách sạn, xưởng và chăm sóc" },
  "intern-after": { component: InternAfterFilm, durationInFrames: INTERN_AFTER_DURATION, label: "Địa chỉ, chỗ ở và sau kỳ" },
  work: { component: WorkFilm, durationInFrames: WORK_DURATION, label: "Hợp đồng lao động" },
  "work-job": { component: WorkJobFilm, durationInFrames: WORK_JOB_DURATION, label: "Bốn nhóm việc" },
  "work-day": { component: WorkDayFilm, durationInFrames: WORK_DAY_DURATION, label: "Hồ sơ, ngày bay và ngày về" },
  company: { component: CompanyFilm, durationInFrames: COMPANY_DURATION, label: `Câu chuyện ${site.name}` },
} as const;

export function FramePlayer({ frames, label }: { frames: ReelFrame[]; label: string }) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (frames.length === 0) return null;

  return (
    <figure className="film-stage relative mx-auto aspect-video overflow-hidden rounded-[1.25rem] border border-white/50 shadow-[0_18px_50px_rgb(15_39_68/14%)] sm:rounded-[1.75rem]">
      <Player
        component={FrameReel}
        inputProps={{ frames }}
        durationInFrames={frames.length * FRAME_LENGTH}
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
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  );
}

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
