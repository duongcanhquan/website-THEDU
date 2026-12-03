import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageBanner } from "@/components/public/page-banner";
import { photoForPlace } from "@/components/public/photos";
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
    <article className="page-shell py-3 sm:py-4">
      <PageBanner
        kicker={`${job.country} · ${job.industry}`}
        title={job.title}
        image={job.thumbnail_url || photoForPlace(`${job.country} ${job.industry}`)}
        alt={job.title}
      />
      <div className="glass mt-5 w-full rounded-[1.5rem] px-4 py-5 sm:rounded-[1.75rem] sm:px-6 sm:py-6 lg:px-8">
        <p className="font-heading text-2xl font-semibold">{job.salary_range}</p>
        <dl className="mt-6 grid gap-3 text-sm">
          <div className="rounded-2xl bg-background/80 p-4">
            <dt className="text-muted-foreground">Điều kiện</dt>
            <dd className="mt-1 leading-7">{job.requirements}</dd>
          </div>
          <div className="rounded-2xl bg-background/80 p-4">
            <dt className="text-muted-foreground">Quyền lợi</dt>
            <dd className="mt-1 leading-7">{job.benefits}</dd>
          </div>
          <div className="rounded-2xl bg-background/80 p-4">
            <dt className="text-muted-foreground">Số chỗ và hạn nộp</dt>
            <dd className="mt-1">
              {job.slots} chỗ{job.deadline ? ` · hạn ${job.deadline}` : ""}
            </dd>
          </div>
        </dl>
        <div className="mt-8">
          <RichText html={job.content} />
        </div>
      </div>
    </article>
  );
}
