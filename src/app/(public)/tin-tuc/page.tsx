import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { photos } from "@/components/public/photos";
import { listPublishedPosts } from "@/services/posts";

export const metadata: Metadata = {
  title: "Tin tức Đài Loan",
  description: "Tin du học, thực tập và lao động tại Đài Loan.",
};

export default async function NewsPage() {
  const posts = await listPublishedPosts();

  return (
    <main className="page-shell flex flex-col gap-6 py-3 sm:py-4">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold tracking-wide text-primary uppercase">Tin tức</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-foreground md:text-5xl">Việc cần biết trước khi đi Đài Loan</h1>
        <p className="mt-4 text-lg leading-8 text-foreground">
          Bài về chương trình thực tập, tiếng Hoa, hồ sơ và những dòng phải có trên hợp đồng.
        </p>
      </header>
      {posts.length === 0 ? (
        <p className="glass rounded-3xl px-5 py-4 text-base text-foreground">Chưa có tin mới.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <li key={post.id}>
              <Link
                href={`/tin-tuc/${post.slug}`}
                className="group block overflow-hidden rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <div className="relative">
                  <Image
                    src={post.thumbnail_url || photos.coffee}
                    alt={post.title}
                    width={1200}
                    height={800}
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="absolute inset-x-3 bottom-3">
                    <div className="caption-glass rounded-2xl px-4 py-3">
                      <h2 className="line-clamp-2 text-lg font-semibold text-slate-950">{post.title}</h2>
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
