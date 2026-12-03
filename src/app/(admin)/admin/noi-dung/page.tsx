import type { Metadata } from "next";

import { ContentDesk } from "@/components/admin/content-desk";
import { listAdminMedia } from "@/services/media";
import { listAdminBlocks } from "@/services/site-content";

export const metadata: Metadata = { title: "Nội dung trang" };

export default async function SiteContentPage() {
  const [blocks, media] = await Promise.all([listAdminBlocks(), listAdminMedia()]);

  return (
    <main className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Nội dung trang</h2>
      <ContentDesk blocks={blocks} media={media} />
    </main>
  );
}
