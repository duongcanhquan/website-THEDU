"use client";

import { useState } from "react";
import { toast } from "sonner";

import { submitApplicationAction } from "@/actions/applications";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { applicationTracks } from "@/lib/validations/application";

const fieldClass =
  "h-11 w-full rounded-lg border border-border/60 bg-background px-3 text-sm text-foreground";

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [received, setReceived] = useState(false);

  if (received) {
    return (
      <p className="text-base leading-8 text-foreground">
        Đã ghi nhận hồ sơ. {site.name} sẽ liên hệ theo số điện thoại hoặc email vừa gửi.
      </p>
    );
  }

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const payload = {
          fullName: String(form.get("fullName") ?? ""),
          phone: String(form.get("phone") ?? ""),
          email: String(form.get("email") ?? ""),
          track: String(form.get("track") ?? ""),
          note: String(form.get("note") ?? ""),
        };
        setPending(true);
        void submitApplicationAction(payload).then((result) => {
          setPending(false);
          if (!result.success) {
            toast.error(result.error ?? "Chưa gửi được");
            return;
          }
          setReceived(true);
        });
      }}
    >
      <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="fullName">
        Họ tên
        <input id="fullName" name="fullName" required autoComplete="name" className={fieldClass} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="phone">
          Số điện thoại
          <input id="phone" name="phone" required autoComplete="tel" inputMode="tel" className={fieldClass} />
        </label>
        <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="email">
          Email
          <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="track">
        Hướng đi
        <select id="track" name="track" required className={fieldClass} defaultValue="Du học">
          {applicationTracks.map((track) => (
            <option key={track} value={track}>
              {track} tại Đài Loan
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor="note">
        Nhu cầu
        <textarea id="note" name="note" required rows={5} className={`${fieldClass} h-auto py-3`} />
      </label>
      <Button type="submit" disabled={pending} className="h-11 w-fit px-5">
        {pending ? "Đang gửi" : "Gửi hồ sơ"}
      </Button>
    </form>
  );
}
