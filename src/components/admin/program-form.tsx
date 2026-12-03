"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { saveProgramAction } from "@/actions/programs";
import { Field, ThumbnailField, controlClass } from "@/components/admin/field";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  programCategories,
  programFormSchema,
  programStatuses,
  type ProgramFormInput,
  type ProgramRecord,
} from "@/lib/validations/program";

const categoryLabel = {
  "du-hoc": "Du học",
  "dao-tao-nghe": "Đào tạo nghề",
  "ngoai-ngu": "Ngoại ngữ",
} as const;

export function ProgramForm({ program }: { program: ProgramRecord | null }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const form = useForm<ProgramFormInput>({
    resolver: zodResolver(programFormSchema),
    defaultValues: {
      id: program?.id,
      title: program?.title ?? "",
      category: program?.category ?? "du-hoc",
      country: program?.country ?? "",
      tuition_fee: program?.tuition_fee ?? "",
      scholarship_info: program?.scholarship_info ?? "",
      duration: program?.duration ?? "",
      thumbnail_url: program?.thumbnail_url ?? "",
      summary: program?.summary ?? "",
      content: program?.content ?? "<p></p>",
      is_featured: program?.is_featured ?? false,
      status: program?.status ?? "draft",
    },
  });

  return (
    <form
      className="mx-auto flex w-full min-w-0 max-w-3xl flex-col gap-5"
      onSubmit={form.handleSubmit((values) => {
        startTransition(async () => {
          const result = await saveProgramAction(values);
          if (!result.success || !result.data) {
            toast.error(result.error ?? "Không lưu được");
            return;
          }
          toast.success("Đã lưu chương trình");
          router.push(`/admin/programs/${result.data.id}`);
          router.refresh();
        });
      })}
    >
      <Field label="Tiêu đề" htmlFor="title" error={form.formState.errors.title?.message}>
        <Input id="title" className="h-11" {...form.register("title")} />
      </Field>
      <div className="grid min-w-0 gap-5 md:grid-cols-2">
        <Field label="Nhóm" htmlFor="category" error={form.formState.errors.category?.message}>
          <select id="category" className={controlClass} {...form.register("category")}>
            {programCategories.map((item) => (
              <option key={item} value={item}>
                {categoryLabel[item]}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Quốc gia" htmlFor="country" error={form.formState.errors.country?.message}>
          <Input id="country" className="h-11" {...form.register("country")} />
        </Field>
        <Field label="Học phí" htmlFor="tuition_fee" error={form.formState.errors.tuition_fee?.message}>
          <Input id="tuition_fee" className="h-11" {...form.register("tuition_fee")} />
        </Field>
        <Field label="Thời lượng" htmlFor="duration" error={form.formState.errors.duration?.message}>
          <Input id="duration" className="h-11" {...form.register("duration")} />
        </Field>
      </div>
      <Field label="Học bổng" htmlFor="scholarship_info" error={form.formState.errors.scholarship_info?.message}>
        <Input id="scholarship_info" className="h-11" {...form.register("scholarship_info")} />
      </Field>
      <Field label="Tóm tắt" htmlFor="summary" error={form.formState.errors.summary?.message}>
        <textarea id="summary" rows={3} className="w-full rounded-lg border border-border/60 bg-background px-3 py-2 text-sm" {...form.register("summary")} />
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
      <div className="flex flex-wrap items-center gap-4">
        <Field label="Trạng thái" htmlFor="status" error={form.formState.errors.status?.message}>
          <select id="status" className={controlClass} {...form.register("status")}>
            {programStatuses.map((item) => (
              <option key={item} value={item}>
                {item === "published" ? "Xuất bản" : "Bản nháp"}
              </option>
            ))}
          </select>
        </Field>
        <label className="mt-6 flex items-center gap-2 text-sm">
          <input type="checkbox" className="size-4" {...form.register("is_featured")} />
          Nổi bật
        </label>
      </div>
      <Button type="submit" className="h-11 w-full cursor-pointer sm:w-auto" disabled={pending}>
        {pending ? "Đang lưu..." : "Lưu chương trình"}
      </Button>
    </form>
  );
}
