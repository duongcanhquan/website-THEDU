import imageCompression from "browser-image-compression";

const maxBytes = 250 * 1024;

export async function compressToWebp(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Chỉ nhận file ảnh");
  }

  const compressed = await imageCompression(file, {
    maxSizeMB: 0.25,
    maxWidthOrHeight: 1600,
    useWebWorker: true,
    fileType: "image/webp",
  });

  if (compressed.type !== "image/webp" || compressed.size > maxBytes) {
    throw new Error("Không nén được ảnh WebP dưới 250 KB");
  }

  return new File([compressed], "image.webp", { type: "image/webp" });
}
