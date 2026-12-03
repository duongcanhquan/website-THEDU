"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Label } from "@/components/ui/label";
import { uploadContentImage } from "@/lib/upload-image";

export function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}

export const controlClass =
  "h-11 w-full max-w-full rounded-lg border border-border/60 bg-background px-3 text-sm text-foreground";

export function ThumbnailField({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string) => void;
}) {
  const [pending, setPending] = useState(false);

  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <input
        aria-label="Liên kết ảnh bìa"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="https://"
        className={controlClass}
      />
      <label className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg border border-border/60 px-4 text-sm whitespace-nowrap">
        {pending ? "Đang tải..." : "Tải ảnh bìa"}
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          disabled={pending}
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (!file) return;
            setPending(true);
            void uploadContentImage(file)
              .then((url) => {
                onChange(url);
                toast.success("Đã tải ảnh bìa");
              })
              .catch((error: unknown) => {
                toast.error(error instanceof Error ? error.message : "Không tải được ảnh");
              })
              .finally(() => setPending(false));
          }}
        />
      </label>
    </div>
  );
}
