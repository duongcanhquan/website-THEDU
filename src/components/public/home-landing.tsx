import Image from "next/image";
import Link from "next/link";

import { PathsFilmPlayer } from "@/components/public/film";
import { HomeHero } from "@/components/public/home-hero";
import { photos } from "@/components/public/photos";
import { SceneStrip } from "@/components/public/scene-strip";
import { buttonVariants } from "@/components/ui/button";
import { blocksFor, toSlides } from "@/lib/site-defaults";
import { listPublishedPosts } from "@/services/posts";
import { listPublicBlocks } from "@/services/site-content";
import { cn } from "cn";

export async function HomeLanding() {
  const [blocks, posts] = await Promise.all([listPublicBlocks("home"), listPublishedPosts()]);
  const doors = blocksFor(blocks, "home", "door");
  const places = blocksFor(blocks, "home", "place");
  const news = posts.slice(0, 3);

  return (
    <main className="page-shell flex flex-col gap-8 py-3 lg:gap-10 lg:py-4">
      <HomeHero slides={toSlides(blocksFor(blocks, "home", "hero"))} />

      <PathsFilmPlayer />

      <ul className="grid gap-3 md:grid-cols-3">
        {doors.map((door) => (
          <li key={door.id}>
            <Link
              href={door.href || "/dai-loan"}
              className="group relative block overflow-hidden rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Image
                src={door.image_url}
                alt={door.image_alt || door.title}
                width={1200}
                height={900}
                className="banner-drift aspect-[4/3] w-full object-cover lg:aspect-[5/4]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
              <div className="absolute inset-x-3 bottom-3">
                <div className="caption-glass rounded-2xl px-4 py-3">
                  <p className="text-2xl font-semibold text-slate-950">{door.title}</p>
                  <p className="mt-1 text-base leading-6 text-slate-800">{door.body}</p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <SceneStrip slides={toSlides(blocksFor(blocks, "home", "strip"))} />

      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {places.map((place) => (
          <li key={place.id}>
            <Link href="/dai-loan" className="relative block overflow-hidden rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
              <Image src={place.image_url} alt={place.image_alt || place.title} width={900} height={1100} className="banner-drift aspect-[4/5] w-full object-cover sm:aspect-[3/4]" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
              <div className="absolute inset-x-3 bottom-3">
                <div className="caption-glass rounded-2xl px-4 py-3">
                  <p className="text-lg font-semibold text-slate-950">{place.title}</p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <section aria-labelledby="news-heading" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="news-heading" className="text-2xl font-semibold tracking-tight text-foreground">Tin tức</h2>
          <Link href="/tin-tuc" className="inline-flex min-h-11 items-center text-sm font-semibold text-primary">
            Xem tất cả
          </Link>
        </div>
        {news.length === 0 ? (
          <p className="glass rounded-3xl px-5 py-4 text-base text-foreground">Chưa có tin mới.</p>
        ) : (
          <ul className="grid gap-4 md:grid-cols-3">
            {news.map((post) => (
              <li key={post.id}>
                <Link href={`/tin-tuc/${post.slug}`} className="block overflow-hidden rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                  <div className="relative">
                    <Image src={post.thumbnail_url || photos.coffee} alt={post.title} width={1200} height={800} className="aspect-[16/10] w-full object-cover" />
                    <div className="absolute inset-x-3 bottom-3">
                      <div className="caption-glass rounded-2xl px-4 py-3">
                        <p className="line-clamp-2 text-lg font-semibold text-slate-950">{post.title}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="glass flex flex-col gap-4 rounded-[1.75rem] p-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">Ứng tuyển</p>
          <h2 className="mt-1 text-2xl font-semibold text-foreground">Gửi hồ sơ du học, thực tập hoặc lao động</h2>
          <p className="mt-2 text-base leading-7 text-foreground">Hồ sơ được ghi vào danh sách liên hệ. Có người phụ trách sẽ gọi lại theo số điện thoại.</p>
        </div>
        <Link href="/lien-he" className={cn(buttonVariants(), "h-11 px-5")}>
          Gửi hồ sơ
        </Link>
      </section>
    </main>
  );
}
