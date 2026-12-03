"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { deleteMediaAction } from "@/actions/media";
import { DeleteRowButton } from "@/components/admin/delete-row-button";
import { uploadContentImage } from "@/lib/upload-image";
import type { MediaAsset } from "@/types/site-content";

export function MediaLibrary({ assets }: { assets: MediaAsset[] }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [, startTransition] = useTransition();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-xl text-sm text-muted-foreground">
          Ảnh được nén WebP rồi tải lên Cloudflare R2. Chọn ảnh này khi sửa nội dung trang.
        </p>
        <label className="inline-flex h-11 cursor-pointer items-center rounded-lg border border-border/60 px-4 text-sm">
          {pending ? "Đang tải..." : "Tải ảnh lên"}
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            disabled={pending}
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (!file) return;
              setPending(true);
              void uploadContentImage(file)
                .then(() => {
                  toast.success("Đã lưu ảnh trên R2");
                  startTransition(() => router.refresh());
                })
                .catch((error: unknown) => {
                  toast.error(error instanceof Error ? error.message : "Không tải được ảnh");
                })
                .finally(() => setPending(false));
            }}
          />
        </label>
      </div>
      {assets.length === 0 ? (
        <div className="rounded-xl border border-border/60 px-6 py-16 text-center">
          <p className="font-heading text-base font-semibold">Thư viện trống</p>
          <p className="mt-2 text-sm text-muted-foreground">Tải ảnh bìa hoặc ảnh trong bài viết, chúng sẽ hiện ở đây.</p>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {assets.map((asset) => (
            <li key={asset.id} className="overflow-hidden rounded-xl border border-border/60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset.url} alt={asset.alt} className="aspect-[4/3] w-full object-cover" />
              <div className="flex items-center justify-between gap-2 p-2">
                <p className="truncate text-sm">{asset.alt || "Ảnh"}</p>
                <DeleteRowButton id={asset.id} label={asset.alt || "ảnh"} action={deleteMediaAction} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
