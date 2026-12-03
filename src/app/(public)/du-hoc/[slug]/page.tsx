import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageBanner } from "@/components/public/page-banner";
import { photoForPlace } from "@/components/public/photos";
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
    <article className="page-shell py-3 sm:py-4">
      <PageBanner
        kicker={program.country}
        title={program.title}
        image={program.thumbnail_url || photoForPlace(program.country)}
        alt={program.title}
      />
      <div className="glass mt-5 w-full rounded-[1.5rem] px-4 py-5 sm:rounded-[1.75rem] sm:px-6 sm:py-6 lg:px-8">
        <p className="text-base leading-7 text-muted-foreground">{program.summary}</p>
        <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
          <div className="rounded-2xl bg-background/80 p-4">
            <dt className="text-muted-foreground">Học phí</dt>
            <dd className="mt-1 font-medium">{program.tuition_fee}</dd>
          </div>
          <div className="rounded-2xl bg-background/80 p-4">
            <dt className="text-muted-foreground">Thời lượng</dt>
            <dd className="mt-1 font-medium">{program.duration}</dd>
          </div>
          <div className="rounded-2xl bg-background/80 p-4">
            <dt className="text-muted-foreground">Học bổng</dt>
            <dd className="mt-1 font-medium">{program.scholarship_info || "Đang cập nhật"}</dd>
          </div>
        </dl>
        <div className="mt-8">
          <RichText html={program.content} />
        </div>
      </div>
    </article>
  );
}
