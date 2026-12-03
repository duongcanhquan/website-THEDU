"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { deleteSiteBlockAction, importDefaultBlocksAction, importPageDefaultsAction, saveSiteBlockAction } from "@/actions/site-content";
import { DeleteRowButton } from "@/components/admin/delete-row-button";
import { Field, ThumbnailField, controlClass } from "@/components/admin/field";
import { DataTable } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import { defaultBlocks } from "@/lib/site-defaults";
import { pageCatalog, pageLabel, slotLabel, slotsFor } from "@/lib/site-catalog";
import type { SiteBlockFormInput } from "@/lib/validations/site-content";
import type { MediaAsset, SiteBlock, SitePage } from "@/types/site-content";

function blank(page: SitePage, sort: number): SiteBlockFormInput {
  return {
    page,
    slot: slotsFor(page)[0]?.slot ?? "heading",
    kicker: "",
    title: "",
    body: "",
    image_url: "",
    image_alt: "",
    href: "",
    sort_order: sort,
  };
}

export function ContentDesk({ blocks, media }: { blocks: SiteBlock[]; media: MediaAsset[] }) {
  const router = useRouter();
  const [page, setPage] = useState<SitePage>("home");
  const [draft, setDraft] = useState<SiteBlockFormInput>(blank("home", 0));
  const [pending, startTransition] = useTransition();
  const stored = blocks.filter((block) => block.page === page);
  const visible = stored.length > 0 ? stored : defaultBlocks.filter((block) => block.page === page);

  function choose(next: SitePage) {
    setPage(next);
    setDraft(blank(next, blocks.filter((block) => block.page === next).length));
  }

  function openPreview(rowId: string) {
    const preview = visible.find((item) => item.id === rowId);
    if (!preview) return;
    startTransition(async () => {
      const result = await importPageDefaultsAction(page);
      if (!result.success || !result.data) {
        toast.error(result.error ?? "Không mở được nội dung");
        return;
      }
      const match = result.data.blocks.find(
        (item) => item.slot === preview.slot && item.sort_order === preview.sort_order && item.title === preview.title,
      );
      if (match) setDraft(match);
      toast.success("Đã mở mục để sửa. Lưu xong, trang công khai dùng bản này.");
      router.refresh();
    });
  }

  function save() {
    startTransition(async () => {
      const result = await saveSiteBlockAction(draft);
      if (!result.success) {
        toast.error(result.error ?? "Không lưu được");
        return;
      }
      toast.success("Đã lưu nội dung");
      setDraft(blank(page, visible.length + 1));
      router.refresh();
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {pageCatalog.map((item) => (
          <Button
            key={item.page}
            type="button"
            variant={item.page === page ? "default" : "outline"}
            className="h-11 cursor-pointer"
            onClick={() => choose(item.page)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      {blocks.length === 0 ? (
        <div className="rounded-xl border border-border/60 px-6 py-8">
          <p className="font-heading text-base font-semibold">Trang công khai đang dùng bản sẵn</p>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Nạp bản hiện tại vào cơ sở dữ liệu để sửa, thêm và xóa. Ảnh mới tải lên Cloudflare R2.
          </p>
          <Button
            type="button"
            className="mt-4 h-11 cursor-pointer"
            disabled={pending}
            onClick={() => {
              startTransition(async () => {
                const result = await importDefaultBlocksAction();
                if (!result.success) {
                  toast.error(result.error ?? "Không nạp được");
                  return;
                }
                toast.success("Đã nạp nội dung hiện tại");
                router.refresh();
              });
            }}
          >
            Nạp nội dung hiện tại
          </Button>
        </div>
      ) : null}

      <DataTable
        columns={[
          { key: "slot", header: "Nhóm" },
          { key: "title", header: "Tiêu đề" },
        ]}
        rows={visible.map((block) => ({
          id: block.id,
          slot: slotLabel(block.page, block.slot),
          title: block.title,
        }))}
        searchPlaceholder="Tìm nội dung"
        emptyTitle={`Chưa có mục trên ${pageLabel(page)}`}
        emptyDescription="Thêm mục bên dưới. Khi một nhóm có dữ liệu, trang công khai dùng nhóm đó thay cho bản sẵn."
        actions={(row) => stored.length === 0 ? (
          <Button
            type="button"
            variant="outline"
            className="h-11 cursor-pointer"
            disabled={pending}
            onClick={() => openPreview(row.id)}
          >
            Sửa
          </Button>
        ) : (
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-11 cursor-pointer"
              onClick={() => {
                const block = blocks.find((item) => item.id === row.id);
                if (!block) return;
                setDraft(block);
              }}
            >
              Sửa
            </Button>
            <DeleteRowButton id={row.id} label={row.title} action={deleteSiteBlockAction} />
          </div>
        )}
      />

      {stored.length === 0 ? (
        <div className="rounded-xl border border-border/60 px-6 py-8">
          <p className="font-heading text-base font-semibold">{pageLabel(page)} đang hiện bản sẵn</p>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Bấm Sửa trên một dòng để mở đúng chữ và ảnh đang hiện. Có thể đổi tiêu đề, nội dung, ảnh, rồi lưu.
          </p>
          <Button
            type="button"
            className="mt-4 h-11 cursor-pointer"
            disabled={pending}
            onClick={() => {
              startTransition(async () => {
                const result = await importPageDefaultsAction(page);
                if (!result.success) {
                  toast.error(result.error ?? "Không nạp được");
                  return;
                }
                toast.success("Đã nạp trang này. Có thể sửa, xóa hoặc thêm.");
                router.refresh();
              });
            }}
          >
            Nạp trang này để sửa
          </Button>
        </div>
      ) : null}

      {stored.length > 0 || draft.id ? <form
        className="grid gap-4 rounded-xl border border-border/60 p-4 md:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <h2 className="font-heading text-base font-semibold md:col-span-2">{draft.id ? "Sửa mục" : "Thêm mục"}</h2>
        <Field label="Nhóm" htmlFor="slot">
          <select
            id="slot"
            className={controlClass}
            value={draft.slot}
            onChange={(event) => {
              const slot = slotsFor(page).find((item) => item.slot === event.target.value)?.slot;
              if (slot) setDraft((current) => ({ ...current, slot }));
            }}
          >
            {slotsFor(page).map((item) => (
              <option key={item.slot} value={item.slot}>
                {item.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Thứ tự" htmlFor="sort">
          <input
            id="sort"
            type="number"
            min={0}
            max={99}
            className={controlClass}
            value={draft.sort_order}
            onChange={(event) => setDraft((current) => ({ ...current, sort_order: Number(event.target.value) }))}
          />
        </Field>
        <Field label="Nhãn nhỏ" htmlFor="kicker">
          <input id="kicker" className={controlClass} value={draft.kicker} onChange={(event) => setDraft((current) => ({ ...current, kicker: event.target.value }))} />
        </Field>
        <Field label="Tiêu đề" htmlFor="title">
          <input id="title" required className={controlClass} value={draft.title} onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))} />
        </Field>
        <Field label="Nội dung" htmlFor="body">
          <textarea id="body" rows={5} className={`${controlClass} h-auto py-2`} value={draft.body} onChange={(event) => setDraft((current) => ({ ...current, body: event.target.value }))} />
          {draft.slot === "beat" ? (
            <p className="text-sm text-muted-foreground">Mỗi ý phụ viết một dòng và bắt đầu bằng dấu gạch ngang.</p>
          ) : null}
        </Field>
        <Field label="Đường dẫn hoặc email" htmlFor="href">
          <input id="href" className={controlClass} value={draft.href} onChange={(event) => setDraft((current) => ({ ...current, href: event.target.value }))} placeholder="/du-hoc" />
        </Field>
        <div className="md:col-span-2">
          <Field label="Ảnh" htmlFor="image">
            <ThumbnailField value={draft.image_url} onChange={(url) => setDraft((current) => ({ ...current, image_url: url }))} />
          </Field>
          {media.length > 0 ? (
            <div className="mt-2 flex gap-2 overflow-x-auto">
              {media.slice(0, 12).map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  className="size-16 shrink-0 overflow-hidden rounded-lg border border-border/60"
                  onClick={() => setDraft((current) => ({ ...current, image_url: asset.url, image_alt: current.image_alt || asset.alt }))}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset.url} alt={asset.alt} className="size-full object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <Field label="Mô tả ảnh" htmlFor="alt">
          <input id="alt" className={controlClass} value={draft.image_alt} onChange={(event) => setDraft((current) => ({ ...current, image_alt: event.target.value }))} />
        </Field>
        <div className="flex items-end">
          <Button type="submit" className="h-11 cursor-pointer" disabled={pending}>
            {pending ? "Đang lưu..." : "Lưu"}
          </Button>
        </div>
      </form> : null}
    </div>
  );
}
