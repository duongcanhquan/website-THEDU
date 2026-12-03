import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CoverImage } from "@/components/shared/cover-image";
import { RichText } from "@/components/shared/rich-text";
import { shareMetadata } from "@/lib/seo";
import { getOpenJob } from "@/services/jobs";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = await getOpenJob(slug);
  if (!job) return { title: "Không tìm thấy đơn hàng" };
  return shareMetadata({
    title: job.title,
    description: `${job.title} tại ${job.country}. Mức lương ${job.salary_range}.`,
    path: `/viec-lam/${job.slug}`,
    image: job.thumbnail_url,
  });
}

export default async function JobPage({ params }: PageProps) {
  const { slug } = await params;
  const job = await getOpenJob(slug);
  if (!job) notFound();

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <p className="text-sm font-medium text-primary">
        {job.country} · {job.industry}
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{job.title}</h1>
      <p className="mt-4 font-heading text-2xl font-semibold">{job.salary_range}</p>
      <dl className="mt-6 grid gap-4 text-sm">
        <div>
          <dt className="text-muted-foreground">Điều kiện</dt>
          <dd className="mt-1 leading-7">{job.requirements}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Quyền lợi</dt>
          <dd className="mt-1 leading-7">{job.benefits}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Số chỗ và hạn nộp</dt>
          <dd className="mt-1">
            {job.slots} chỗ{job.deadline ? ` · hạn ${job.deadline}` : ""}
          </dd>
        </div>
      </dl>
      <CoverImage src={job.thumbnail_url} alt={job.title} />
      <div className="mt-10">
        <RichText html={job.content} />
      </div>
    </article>
  );
}
