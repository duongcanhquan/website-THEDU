import type { Metadata } from "next";

import { listPublishedArticles } from "@/services/articles";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bài viết",
  description: "Tin tức và bài viết từ nhà trường.",
  openGraph: {
    title: `Bài viết | ${site.name}`,
    description: "Tin tức và bài viết từ nhà trường.",
  },
};

export default async function ArticlesPage() {
  const articles = await listPublishedArticles();

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-14 md:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Bài viết</h1>
      <p className="mt-3 text-base text-muted-foreground">Các bài đã xuất bản từ nhà trường.</p>

      {articles.length === 0 ? (
        <div className="mt-10 rounded-xl border border-border/60 px-6 py-16 text-center">
          <p className="font-heading text-lg font-semibold text-foreground">Chưa có bài viết</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
            Khi có bài được xuất bản, danh sách sẽ hiện ở đây.
          </p>
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-border/60 rounded-xl border border-border/60">
          {articles.map((article) => (
            <li key={article.id} className="px-5 py-4">
              <h2 className="text-lg font-semibold text-foreground">{article.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{article.excerpt}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
