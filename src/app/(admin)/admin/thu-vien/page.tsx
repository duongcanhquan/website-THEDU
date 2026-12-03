import type { Metadata } from "next";

import { MediaLibrary } from "@/components/admin/media-library";
import { listAdminMedia } from "@/services/media";

export const metadata: Metadata = { title: "Thư viện ảnh" };

export default async function MediaPage() {
  const assets = await listAdminMedia();

  return (
    <main className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Thư viện ảnh</h2>
      <MediaLibrary assets={assets} />
    </main>
  );
}
