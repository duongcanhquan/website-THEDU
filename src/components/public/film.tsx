"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";

type FilmName =
  | "paths"
  | "taiwan"
  | "life"
  | "company"
  | "study"
  | "study-level"
  | "study-file"
  | "intern"
  | "intern-place"
  | "intern-after"
  | "work"
  | "work-job"
  | "work-day";
type PlayerProps = { film: FilmName };
type FramePlayerProps = { frames: { src: string; kicker: string; title: string; line: string; tint: string }[]; label: string };

function FilmHold() {
  return <div className="film-stage mx-auto aspect-video rounded-[1.75rem] bg-sky-100" />;
}

function WhenVisible({ film }: { film: FilmName }) {
  const ref = useRef<HTMLDivElement>(null);
  const [Player, setPlayer] = useState<ComponentType<PlayerProps> | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let stop = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        void import("@/components/public/story-player").then((module) => {
          if (!stop) setPlayer(() => module.StoryPlayer);
        });
      },
      { rootMargin: "160px" },
    );
    observer.observe(node);
    return () => {
      stop = true;
      observer.disconnect();
    };
  }, []);

  return <div ref={ref}>{Player ? <Player film={film} /> : <FilmHold />}</div>;
}

function WhenFrames({ frames, label }: FramePlayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [Player, setPlayer] = useState<ComponentType<FramePlayerProps> | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || frames.length === 0) return;
    let stop = false;
    const load = () => {
      observer.disconnect();
      void import("@/components/public/story-player")
        .then((module) => {
          if (!stop) setPlayer(() => module.FramePlayer);
        })
        .catch(() => {
          if (!stop) node.dataset.film = "error";
        });
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) load();
    }, { rootMargin: "160px" });
    observer.observe(node);
    const box = node.getBoundingClientRect();
    if (box.bottom > -160 && box.top < window.innerHeight + 160) load();
    return () => {
      stop = true;
      observer.disconnect();
    };
  }, [frames.length]);

  if (frames.length === 0) return null;
  return <div ref={ref}>{Player ? <Player frames={frames} label={label} /> : <FilmHold />}</div>;
}

export function FrameFilmPlayer({ frames, label }: FramePlayerProps) {
  return <WhenFrames frames={frames} label={label} />;
}

export function PathsFilmPlayer() {
  return <WhenVisible film="paths" />;
}

export function TaiwanFilmPlayer() {
  return <WhenVisible film="taiwan" />;
}

export function LifeFilmPlayer() {
  return <WhenVisible film="life" />;
}

export function CompanyFilmPlayer() {
  return <WhenVisible film="company" />;
}

export function StudyFilmPlayer() {
  return <WhenVisible film="study" />;
}

export function StudyLevelFilmPlayer() {
  return <WhenVisible film="study-level" />;
}

export function StudyFileFilmPlayer() {
  return <WhenVisible film="study-file" />;
}

export function InternFilmPlayer() {
  return <WhenVisible film="intern" />;
}

export function InternPlaceFilmPlayer() {
  return <WhenVisible film="intern-place" />;
}

export function InternAfterFilmPlayer() {
  return <WhenVisible film="intern-after" />;
}

export function WorkFilmPlayer() {
  return <WhenVisible film="work" />;
}

export function WorkJobFilmPlayer() {
  return <WhenVisible film="work-job" />;
}

export function WorkDayFilmPlayer() {
  return <WhenVisible film="work-day" />;
}
