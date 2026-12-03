import { NotFoundState } from "@/components/shared/not-found-state";

export default function PublicNotFound() {
  return (
    <NotFoundState
      title="Nội dung không còn"
      description="Trang này chưa xuất bản hoặc đường dẫn đã thay đổi."
      href="/"
      action="Về trang chủ"
    />
  );
}
