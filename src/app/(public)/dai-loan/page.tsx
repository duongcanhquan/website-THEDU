import type { Metadata } from "next";
import Image from "next/image";

import { FrameFilmPlayer } from "@/components/public/film";
import { IslandStory } from "@/components/public/island-story";
import { blocksFor } from "@/lib/site-defaults";
import { openingLine } from "@/lib/path-stories";
import { listPublicBlocks } from "@/services/site-content";

const filmTints = ["rgba(8,47,73,0.75)", "rgba(3,105,161,0.78)", "rgba(180,83,9,0.76)", "rgba(15,118,110,0.78)"];

export const metadata: Metadata = {
  title: "Đài Loan",
  description: "Đất nước, con người, văn hóa và các dân tộc của Đài Loan.",
};

export default async function TaiwanPage() {
  const blocks = await listPublicBlocks("dai-loan");
  const heading = blocksFor(blocks, "dai-loan", "heading")[0];
  const beats = blocksFor(blocks, "dai-loan", "beat");
  const steps = beats.flatMap((beat) =>
    beat.image_url
      ? [{
          id: beat.id,
          kicker: beat.kicker,
          title: beat.title,
          text: beat.body,
          image: beat.image_url,
          alt: beat.image_alt || beat.title,
        }]
      : [],
  );

  return (
    <main className="page-shell flex flex-col gap-8 py-3 sm:py-4 lg:gap-12">
      <header className="relative isolate min-h-[48svh] overflow-hidden rounded-[1.75rem] bg-[#082f49]">
        {steps[0] ? (
          <Image src={steps[0].image} alt="" fill priority sizes="(min-width: 1280px) 80rem, 100vw" quality={70} className="object-cover" />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-[#082f49] via-[#082f49]/55 to-[#082f49]/15" />
        <div className="relative flex min-h-[48svh] max-w-3xl flex-col justify-end p-6 text-white sm:p-10">
          <p className="text-sm font-semibold tracking-wide text-amber-200 uppercase">{heading?.kicker || "Đài Loan"}</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {heading?.title || "Đất nước, con người và văn hóa"}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/90">
            {heading?.body || "Đảo có núi ở giữa, đồng bằng phía tây và biển phía đông. Bốn vùng thường được nhắc là Đài Bắc, Đài Trung, Cao Hùng và Hoa Liên."}
          </p>
          <p className="mt-6 text-sm font-semibold tracking-wide text-amber-100">{steps.length} phần giới thiệu</p>
        </div>
      </header>

      <div className="path-island flex flex-col gap-8 rounded-[1.75rem] px-3 py-6 sm:px-6 lg:gap-12 lg:px-8">
        <IslandStory steps={steps} />
        <FrameFilmPlayer
          label={heading?.title || "Đài Loan"}
          frames={steps.map((step, index) => ({
            src: step.image,
            kicker: step.kicker,
            title: step.title,
            line: openingLine(step.text),
            tint: filmTints[index % filmTints.length] ?? filmTints[0],
          }))}
        />
      </div>

      <p className="text-sm leading-6 text-muted-foreground">
        Ảnh đồi trà, hồ, đường núi, đền, phố đèn, chợ đêm và lễ hội lấy từ Wikimedia Commons. Ảnh Đài Bắc 101 lấy từ Unsplash.
      </p>
    </main>
  );
}

