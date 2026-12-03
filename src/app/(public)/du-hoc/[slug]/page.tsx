import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CoverImage } from "@/components/shared/cover-image";
import { RichText } from "@/components/shared/rich-text";
import { shareMetadata } from "@/lib/seo";
import { getPublishedProgram } from "@/services/programs";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = await getPublishedProgram(slug);
  if (!program) return { title: "Không tìm thấy chương trình" };
  return shareMetadata({
    title: program.title,
    description: program.summary,
    path: `/du-hoc/${program.slug}`,
    image: program.thumbnail_url,
  });
}

export default async function ProgramPage({ params }: PageProps) {
  const { slug } = await params;
  const program = await getPublishedProgram(slug);
  if (!program) notFound();

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <p className="text-sm font-medium text-primary">{program.country}</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{program.title}</h1>
      <p className="mt-4 text-base leading-7 text-muted-foreground">{program.summary}</p>
      <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-muted-foreground">Học phí</dt>
          <dd className="font-medium">{program.tuition_fee}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Thời lượng</dt>
          <dd className="font-medium">{program.duration}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Học bổng</dt>
          <dd className="font-medium">{program.scholarship_info || "Đang cập nhật"}</dd>
        </div>
      </dl>
      <CoverImage src={program.thumbnail_url} alt={program.title} />
      <div className="mt-10">
        <RichText html={program.content} />
      </div>
    </article>
  );
}
