import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { PageBanner } from "@/components/public/page-banner";
import { photos } from "@/components/public/photos";
import { listPublishedPosts } from "@/services/posts";

export const metadata: Metadata = {
  title: "Cẩm nang Đài Loan",
  description: "Bài viết du học, thực tập và lao động tại Đài Loan.",
};

export default async function PostsPage() {
  const posts = await listPublishedPosts();

  return (
    <main className="page-shell py-3 sm:py-4">
      <PageBanner
        kicker="Cẩm nang"
        title="Đài Loan, từng việc một"
        image={photos.classroom}
        alt="Sinh viên trong giảng đường"
        slides={[
          { src: photos.classroom, alt: "Giảng đường có sinh viên", label: "Lớp học" },
          { src: photos.study, alt: "Bàn học với sổ và máy tính", label: "Hồ sơ" },
          { src: photos.students, alt: "Sinh viên trên khuôn viên", label: "Khuôn viên" },
        ]}
      />
      {posts.length === 0 ? (
        <p className="glass mt-6 rounded-3xl px-5 py-4 text-sm text-muted-foreground">Chưa có bài viết.</p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {posts.map((post) => (
            <li key={post.id}>
              <Link
                href={`/cam-nang/${post.slug}`}
                className="group block overflow-hidden rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <div className="relative">
                  <Image
                    src={post.thumbnail_url || photos.study}
                    alt={post.title}
                    width={1200}
                    height={800}
                    className="banner-drift aspect-[16/10] w-full object-cover"
                  />
                  <div className="absolute inset-x-3 bottom-3">
                    <div className="glass rounded-2xl px-4 py-3">
                      <h2 className="text-lg font-semibold text-foreground">{post.title}</h2>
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
