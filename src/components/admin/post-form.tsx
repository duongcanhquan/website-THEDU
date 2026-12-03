"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { savePostAction } from "@/actions/posts";
import { Field, ThumbnailField, controlClass } from "@/components/admin/field";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { postFormSchema, postStatuses, type PostFormInput, type PostRecord } from "@/lib/validations/post";

export function PostForm({ post }: { post: PostRecord | null }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const form = useForm<PostFormInput>({
    resolver: zodResolver(postFormSchema),
    defaultValues: {
      id: post?.id,
      title: post?.title ?? "",
      excerpt: post?.excerpt ?? "",
      thumbnail_url: post?.thumbnail_url ?? "",
      content: post?.content ?? "<p></p>",
      status: post?.status ?? "draft",
    },
  });

  return (
    <form
      className="mx-auto flex w-full min-w-0 max-w-3xl flex-col gap-5"
      onSubmit={form.handleSubmit((values) => {
        startTransition(async () => {
          const result = await savePostAction(values);
          if (!result.success || !result.data) {
            toast.error(result.error ?? "Không lưu được");
            return;
          }
          toast.success("Đã lưu bài viết");
          router.push(`/admin/posts/${result.data.id}`);
          router.refresh();
        });
      })}
    >
      <Field label="Tiêu đề" htmlFor="title" error={form.formState.errors.title?.message}>
        <Input id="title" className="h-11" {...form.register("title")} />
      </Field>
      <Field label="Mô tả ngắn" htmlFor="excerpt" error={form.formState.errors.excerpt?.message}>
        <textarea id="excerpt" rows={3} className="w-full rounded-lg border border-border/60 bg-background px-3 py-2 text-sm" {...form.register("excerpt")} />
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
      <Field label="Trạng thái" htmlFor="status" error={form.formState.errors.status?.message}>
        <select id="status" className={controlClass} {...form.register("status")}>
          {postStatuses.map((item) => (
            <option key={item} value={item}>
              {item === "published" ? "Xuất bản" : "Bản nháp"}
            </option>
          ))}
        </select>
      </Field>
      <Button type="submit" className="h-11 w-full cursor-pointer sm:w-auto" disabled={pending}>
        {pending ? "Đang lưu..." : "Lưu bài viết"}
      </Button>
    </form>
  );
}
