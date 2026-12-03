"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

export function AccessNotice() {
  const params = useSearchParams();

  useEffect(() => {
    if (params.get("notice") === "forbidden") {
      toast.error("Bạn không có quyền truy cập khu quản trị.");
    }
  }, [params]);

  return null;
}
