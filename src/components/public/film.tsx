"use client";

import dynamic from "next/dynamic";

const StoryPlayer = dynamic(
  () => import("@/components/public/story-player").then((module) => module.StoryPlayer),
  {
    ssr: false,
    loading: () => <div className="aspect-video animate-pulse rounded-[1.75rem] bg-sky-100" />,
  },
);

export function PathsFilmPlayer() {
  return <StoryPlayer film="paths" />;
}

export function TaiwanFilmPlayer() {
  return <StoryPlayer film="taiwan" />;
}

export function CompanyFilmPlayer() {
  return <StoryPlayer film="company" />;
}
