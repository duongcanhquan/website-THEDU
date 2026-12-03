import type { Metadata } from "next";
import Link from "next/link";

import { listPublishedPosts } from "@/services/posts";

export const metadata: Metadata = {
  title: "Cẩm nang",
  description: "Bài viết du học và hướng nghiệp.",
};

export default async function PostsPage() {
  const posts = await listPublishedPosts();

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12 md:px-6">
      <p className="text-sm font-medium text-primary">Cẩm nang</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Du học và hướng nghiệp</h1>
      {posts.length === 0 ? (
        <p className="mt-8 text-sm text-muted-foreground">Chưa có bài viết.</p>
      ) : (
        <ul className="mt-8 flex flex-col gap-4">
          {posts.map((post) => (
            <li key={post.id} className="rounded-xl border border-border/60 bg-card p-5">
              <h2 className="text-xl font-semibold">
                <Link href={`/cam-nang/${post.slug}`} className="hover:text-primary">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{post.excerpt}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
