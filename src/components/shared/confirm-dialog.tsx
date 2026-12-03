"use client";

import { useId, useRef } from "react";

import { Button } from "@/components/ui/button";

type ConfirmDialogProps = {
  triggerLabel: string;
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => void;
};

export function ConfirmDialog({
  triggerLabel,
  title,
  description,
  confirmLabel,
  onConfirm,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <Button
        type="button"
        variant="outline"
        className="h-11 cursor-pointer"
        onClick={() => dialogRef.current?.showModal()}
      >
        {triggerLabel}
      </Button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="w-[min(100%-2rem,28rem)] rounded-xl border border-border/60 bg-card p-0 text-card-foreground backdrop:bg-black/40"
      >
        <form method="dialog" className="flex flex-col gap-4 p-5">
          <div>
            <h2 id={titleId} className="text-lg font-semibold">
              {title}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">{description}</p>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="submit" variant="outline" className="h-11 cursor-pointer" value="cancel">
              Hủy
            </Button>
            <Button
              type="submit"
              className="h-11 cursor-pointer"
              value="confirm"
              onClick={onConfirm}
            >
              {confirmLabel}
            </Button>
          </div>
        </form>
      </dialog>
    </>
  );
}
