import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageBanner } from "@/components/public/page-banner";
import { photos } from "@/components/public/photos";
import { RichText } from "@/components/shared/rich-text";
import { shareMetadata } from "@/lib/seo";
import { getPublishedPost } from "@/services/posts";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return { title: "Không tìm thấy bài viết" };
  return shareMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/cam-nang/${post.slug}`,
    image: post.thumbnail_url,
  });
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();

  return (
    <article className="page-shell py-3 sm:py-4">
      <PageBanner
        kicker="Cẩm nang"
        title={post.title}
        image={post.thumbnail_url || photos.study}
        alt={post.title}
      />
      <div className="glass mt-5 w-full rounded-[1.5rem] px-4 py-5 sm:rounded-[1.75rem] sm:px-6 sm:py-6 lg:px-8">
        <p className="text-base leading-7 text-muted-foreground">{post.excerpt}</p>
        <div className="mt-8">
          <RichText html={post.content} />
        </div>
      </div>
    </article>
  );
}
