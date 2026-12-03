"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

import { changeAccountRole } from "@/actions/accounts";
import { roles, type Role } from "@/types/auth";

const roleLabel: Record<Role, string> = {
  admin: "Quản trị",
  staff: "Giáo vụ",
  user: "Học viên",
};

export function RoleSelect({
  userId,
  role,
  disabled,
}: {
  userId: string;
  role: Role;
  disabled: boolean;
}) {
  const [value, setValue] = useState<Role>(role);
  const [pending, startTransition] = useTransition();

  return (
    <select
      aria-label="Đổi quyền"
      value={value}
      disabled={disabled || pending}
      className="h-11 rounded-lg border border-border/60 bg-background px-3 text-sm text-foreground disabled:cursor-not-allowed disabled:opacity-60"
      onChange={(event) => {
        const next = roles.find((item) => item === event.target.value);
        if (!next || next === value) return;
        const previous = value;
        setValue(next);
        startTransition(async () => {
          const result = await changeAccountRole({ userId, role: next });
          if (!result.success) {
            setValue(previous);
            toast.error(result.error ?? "Không đổi được quyền");
            return;
          }
          toast.success("Đã cập nhật quyền");
        });
      }}
    >
      {roles.map((item) => (
        <option key={item} value={item}>
          {roleLabel[item]}
        </option>
      ))}
    </select>
  );
}
