import { registerMediaAction } from "@/actions/media";
import { createContentImageUpload } from "@/actions/upload";
import { compressToWebp } from "@/lib/image-optimizer";

export async function uploadContentImage(file: File): Promise<string> {
  const webp = await compressToWebp(file);
  const ticket = await createContentImageUpload({
    contentType: "image/webp",
    size: webp.size,
  });
  if (!ticket.success || !ticket.data) {
    throw new Error(ticket.error ?? "Không tạo được đường tải ảnh");
  }

  const response = await fetch(ticket.data.uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": "image/webp" },
    body: webp,
  });
  if (!response.ok) throw new Error("Không tải được ảnh lên Cloudflare R2");
  await registerMediaAction({
    url: ticket.data.publicUrl,
    alt: file.name.replace(/\.[^.]+$/, "").slice(0, 180),
    storageKey: ticket.data.storageKey,
  });
  return ticket.data.publicUrl;
}
