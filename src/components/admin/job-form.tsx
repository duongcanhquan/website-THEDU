"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { saveJobAction } from "@/actions/jobs";
import { Field, ThumbnailField, controlClass } from "@/components/admin/field";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { jobFormSchema, jobStatuses, type JobFormInput, type JobRecord } from "@/lib/validations/job";

export function JobForm({ job }: { job: JobRecord | null }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const form = useForm<JobFormInput>({
    resolver: zodResolver(jobFormSchema),
    defaultValues: {
      id: job?.id,
      title: job?.title ?? "",
      country: job?.country ?? "",
      industry: job?.industry ?? "",
      salary_range: job?.salary_range ?? "",
      requirements: job?.requirements ?? "",
      benefits: job?.benefits ?? "",
      thumbnail_url: job?.thumbnail_url ?? "",
      deadline: job?.deadline ?? "",
      slots: job?.slots ?? 0,
      content: job?.content ?? "<p></p>",
      status: job?.status ?? "open",
    },
  });

  return (
    <form
      className="mx-auto flex w-full min-w-0 max-w-3xl flex-col gap-5"
      onSubmit={form.handleSubmit((values) => {
        startTransition(async () => {
          const result = await saveJobAction(values);
          if (!result.success || !result.data) {
            toast.error(result.error ?? "Không lưu được");
            return;
          }
          toast.success("Đã lưu đơn hàng");
          router.push(`/admin/jobs/${result.data.id}`);
          router.refresh();
        });
      })}
    >
      <Field label="Tiêu đề" htmlFor="title" error={form.formState.errors.title?.message}>
        <Input id="title" className="h-11" {...form.register("title")} />
      </Field>
      <div className="grid min-w-0 gap-5 md:grid-cols-2">
        <Field label="Quốc gia" htmlFor="country" error={form.formState.errors.country?.message}>
          <Input id="country" className="h-11" {...form.register("country")} />
        </Field>
        <Field label="Ngành" htmlFor="industry" error={form.formState.errors.industry?.message}>
          <Input id="industry" className="h-11" {...form.register("industry")} />
        </Field>
        <Field label="Mức lương" htmlFor="salary_range" error={form.formState.errors.salary_range?.message}>
          <Input id="salary_range" className="h-11" {...form.register("salary_range")} />
        </Field>
        <Field label="Số chỗ" htmlFor="slots" error={form.formState.errors.slots?.message}>
          <Input id="slots" type="number" min={0} className="h-11" {...form.register("slots", { valueAsNumber: true })} />
        </Field>
        <Field label="Hạn nộp" htmlFor="deadline" error={form.formState.errors.deadline?.message}>
          <Input id="deadline" type="date" className="h-11" {...form.register("deadline")} />
        </Field>
        <Field label="Trạng thái" htmlFor="status" error={form.formState.errors.status?.message}>
          <select id="status" className={controlClass} {...form.register("status")}>
            {jobStatuses.map((item) => (
              <option key={item} value={item}>
                {item === "open" ? "Đang tuyển" : "Đã đóng"}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Điều kiện" htmlFor="requirements" error={form.formState.errors.requirements?.message}>
        <textarea id="requirements" rows={3} className="w-full rounded-lg border border-border/60 bg-background px-3 py-2 text-sm" {...form.register("requirements")} />
      </Field>
      <Field label="Quyền lợi" htmlFor="benefits" error={form.formState.errors.benefits?.message}>
        <textarea id="benefits" rows={3} className="w-full rounded-lg border border-border/60 bg-background px-3 py-2 text-sm" {...form.register("benefits")} />
      </Field>
      <Field label="Ảnh bìa" error={form.formState.errors.thumbnail_url?.message}>
        <Controller
          control={form.control}
          name="thumbnail_url"
          render={({ field }) => <ThumbnailField value={field.value} onChange={field.onChange} />}
        />
      </Field>
      <Field label="Nội dung chi tiết" error={form.formState.errors.content?.message}>
        <Controller
          control={form.control}
          name="content"
          render={({ field }) => (
            <RichTextEditor value={field.value} onChange={field.onChange} disabled={pending} />
          )}
        />
      </Field>
      <Button type="submit" className="h-11 w-full cursor-pointer sm:w-auto" disabled={pending}>
        {pending ? "Đang lưu..." : "Lưu đơn hàng"}
      </Button>
    </form>
  );
}
