import type { Metadata } from "next";
import Link from "next/link";

import { deletePostAction } from "@/actions/posts";
import { DeleteRowButton } from "@/components/admin/delete-row-button";
import { buttonVariants } from "@/components/ui/button";
import { listAdminPosts } from "@/services/posts";

export const metadata: Metadata = { title: "Tin tức" };

export default async function PostsPage() {
  const posts = await listAdminPosts();

  return (
    <main className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Tin tức</h2>
        <Link href="/admin/posts/new" className={buttonVariants({ className: "h-11" })}>
          Thêm bài viết
        </Link>
      </div>
      {posts.length === 0 ? (
        <div className="rounded-xl border border-border/60 px-6 py-16 text-center">
          <p className="font-heading text-base font-semibold">Chưa có bài viết</p>
          <p className="mt-2 text-sm text-muted-foreground">Viết cẩm nang du học và hướng nghiệp để xuất bản.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border/60">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="border-b border-border/60 text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Bài viết</th>
                <th className="px-4 py-3 font-medium">Trạng thái</th>
                <th className="px-4 py-3 font-medium">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-b border-border/60 last:border-0">
                  <td className="px-4 py-3">
                    <Link href={`/admin/posts/${post.id}`} className="font-medium text-primary">
                      {post.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{post.status === "published" ? "Xuất bản" : "Bản nháp"}</td>
                  <td className="px-4 py-3">
                    <DeleteRowButton id={post.id} label={post.title} action={deletePostAction} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
