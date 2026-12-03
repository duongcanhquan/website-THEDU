import { isStaffRole } from "@/lib/auth/role";
import { presignWebpUpload, readR2Config } from "@/lib/r2";
import { getCurrentUser } from "@/services/auth";

export async function createWebpUploadUrl(size: number): Promise<
  | { ok: true; uploadUrl: string; publicUrl: string; storageKey: string }
  | { ok: false; error: string }
> {
  const user = await getCurrentUser();
  if (!user || !isStaffRole(user.role)) {
    return { ok: false, error: "Bạn không có quyền tải ảnh" };
  }
  if (!readR2Config()) {
    return { ok: false, error: "Chưa cấu hình Cloudflare R2" };
  }

  try {
    const signed = await presignWebpUpload(size);
    if (!signed) return { ok: false, error: "Chưa cấu hình Cloudflare R2" };
    return { ok: true, uploadUrl: signed.uploadUrl, publicUrl: signed.publicUrl, storageKey: signed.storageKey };
  } catch {
    return { ok: false, error: "Không tạo được đường tải ảnh" };
  }
}
