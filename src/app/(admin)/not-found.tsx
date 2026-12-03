import { NotFoundState } from "@/components/shared/not-found-state";

export default function AdminNotFound() {
  return (
    <NotFoundState
      title="Không có trang này"
      description="Mục quản trị không tồn tại hoặc đã bị xóa."
      href="/admin"
      action="Về tổng quan"
    />
  );
}
