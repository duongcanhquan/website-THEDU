"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import type { ActionResult } from "@/types/action";

export function DeleteRowButton({
  id,
  label,
  action,
}: {
  id: string;
  label: string;
  action: (id: string) => Promise<ActionResult<{ id: string }>>;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <ConfirmDialog
      triggerLabel={pending ? "Đang xóa..." : "Xóa"}
      title={`Xóa ${label}`}
      description="Mục này sẽ biến khỏi trang công khai. Thao tác không hoàn tác."
      confirmLabel="Xóa"
      onConfirm={() => {
        startTransition(async () => {
          const result = await action(id);
          if (!result.success) {
            toast.error(result.error ?? "Không xóa được");
            return;
          }
          toast.success("Đã xóa");
        });
      }}
    />
  );
}
