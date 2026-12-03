import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PathScreen } from "@/components/public/path-screen";
import { photoForPlace } from "@/components/public/photos";
import { blocksFor } from "@/lib/site-defaults";
import { stepsFromBlocks } from "@/lib/path-stories";
import { listPublishedPrograms } from "@/services/programs";
import { listPublicBlocks } from "@/services/site-content";
import { GraduationCap, Languages, Wallet } from "lucide-react";

export const metadata: Metadata = {
  title: "Du học Đài Loan",
  description: "Khóa tiếng Hoa, cao đẳng nghề hoặc đại học tại Đài Loan. Học phí, tiền nhà và sinh hoạt tính riêng.",
};

export default async function ProgramsPage() {
  const [programs, blocks] = await Promise.all([listPublishedPrograms(), listPublicBlocks("du-hoc")]);
  const heading = blocksFor(blocks, "du-hoc", "heading")[0];

  return (
    <main className="page-shell flex flex-col gap-8 py-3 sm:py-4">
      <PathScreen
        wash="path-study"
        kicker={heading?.kicker || "Du học"}
        title={heading?.title || "Tiếng Hoa, cao đẳng nghề hoặc đại học"}
        cards={blocksFor(blocks, "du-hoc", "card")}
        steps={stepsFromBlocks(blocksFor(blocks, "du-hoc", "beat"))}
        icons={[Languages, GraduationCap, Wallet]}
      />
      {programs.length === 0 ? (
        <p className="glass mt-6 rounded-3xl px-5 py-4 text-base leading-7 text-foreground">Chưa có khóa của từng trường. Khi có tên trường, kỳ nhập học và học phí riêng, khóa sẽ hiện ở đây.</p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {programs.map((program) => (
            <li key={program.id}>
              <Link
                href={`/du-hoc/${program.slug}`}
                className="group block overflow-hidden rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <div className="relative">
                  <Image
                    src={program.thumbnail_url || photoForPlace(program.country)}
                    alt={program.title}
                    width={1200}
                    height={800}
                    className="banner-drift aspect-[16/10] w-full object-cover"
                  />
                  <div className="absolute inset-x-3 bottom-3">
                    <div className="glass rounded-2xl px-4 py-3">
                      <p className="text-xs font-medium text-primary">{program.country}</p>
                      <h2 className="text-lg font-semibold text-foreground">{program.title}</h2>
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
