import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CoverImage } from "@/components/shared/cover-image";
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
    <article className="mx-auto w-full max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <p className="text-sm font-medium text-primary">Cẩm nang</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{post.title}</h1>
      <p className="mt-4 text-base leading-7 text-muted-foreground">{post.excerpt}</p>
      <CoverImage src={post.thumbnail_url} alt={post.title} />
      <div className="mt-10">
        <RichText html={post.content} />
      </div>
    </article>
  );
}
