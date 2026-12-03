"use client";

import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { Table, TableCell, TableHeader, TableRow } from "@tiptap/extension-table";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Table as TableIcon,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { uploadContentImage } from "@/lib/upload-image";
import { cn } from "cn";

type RichTextEditorProps = {
  value: string;
  onChange: (html: string) => void;
  disabled?: boolean;
};

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function ToolButton({
  label,
  active,
  disabled,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-lg text-foreground hover:bg-muted disabled:opacity-50",
        active && "bg-primary text-primary-foreground hover:bg-primary",
      )}
    >
      {children}
    </button>
  );
}

function Toolbar({
  editor,
  disabled,
  uploading,
  onPickImage,
}: {
  editor: Editor;
  disabled?: boolean;
  uploading: boolean;
  onPickImage: () => void;
}) {
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkValue, setLinkValue] = useState("");

  function openLink() {
    const current = editor.getAttributes("link").href;
    setLinkValue(typeof current === "string" ? current : "https://");
    setLinkOpen(true);
  }

  function applyLink() {
    const href = linkValue.trim();
    if (href.length === 0) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      setLinkOpen(false);
      return;
    }
    if (!isHttpUrl(href)) {
      toast.error("Liên kết phải bắt đầu bằng http:// hoặc https://");
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href }).run();
    setLinkOpen(false);
  }

  return (
    <div className="border-b border-border/60 p-2">
      <div className="flex flex-wrap gap-1">
        <ToolButton
          label="Tiêu đề lớn"
          active={editor.isActive("heading", { level: 2 })}
          disabled={disabled}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 />
        </ToolButton>
        <ToolButton
          label="Tiêu đề nhỏ"
          active={editor.isActive("heading", { level: 3 })}
          disabled={disabled}
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        >
          <Heading3 />
        </ToolButton>
        <ToolButton
          label="Đậm"
          active={editor.isActive("bold")}
          disabled={disabled}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold />
        </ToolButton>
        <ToolButton
          label="Nghiêng"
          active={editor.isActive("italic")}
          disabled={disabled}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic />
        </ToolButton>
        <ToolButton
          label="Danh sách"
          active={editor.isActive("bulletList")}
          disabled={disabled}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List />
        </ToolButton>
        <ToolButton
          label="Danh sách đánh số"
          active={editor.isActive("orderedList")}
          disabled={disabled}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered />
        </ToolButton>
        <ToolButton
          label="Trích dẫn"
          active={editor.isActive("blockquote")}
          disabled={disabled}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <Quote />
        </ToolButton>
        <ToolButton
          label="Chèn bảng"
          disabled={disabled}
          onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
        >
          <TableIcon />
        </ToolButton>
        <ToolButton label="Chèn liên kết" active={editor.isActive("link")} disabled={disabled} onClick={openLink}>
          <Link2 />
        </ToolButton>
        <ToolButton label="Chèn ảnh" disabled={disabled || uploading} onClick={onPickImage}>
          <ImagePlus />
        </ToolButton>
      </div>
      {linkOpen ? (
        <form
          className="mt-2 flex flex-col gap-2 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
            applyLink();
          }}
        >
          <input
            aria-label="Địa chỉ liên kết"
            value={linkValue}
            onChange={(event) => setLinkValue(event.target.value)}
            className="h-11 min-w-0 flex-1 rounded-lg border border-border/60 bg-background px-3 text-sm"
          />
          <button type="submit" className="h-11 rounded-lg bg-primary px-4 text-sm text-primary-foreground">
            Gắn liên kết
          </button>
        </form>
      ) : null}
      {uploading ? <p className="mt-2 text-xs text-muted-foreground">Đang nén và tải ảnh...</p> : null}
    </div>
  );
}

export function RichTextEditor({ value, onChange, disabled }: RichTextEditorProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const editor = useEditor({
    immediatelyRender: false,
    editable: !disabled,
    content: value,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: {
          openOnClick: false,
          autolink: true,
          HTMLAttributes: { rel: "noopener noreferrer nofollow", target: "_blank" },
        },
        underline: false,
        strike: false,
        horizontalRule: false,
      }),
      Image.configure({ allowBase64: false }),
      Table.configure({ resizable: false }),
      TableRow,
      TableHeader,
      TableCell,
      Placeholder.configure({ placeholder: "Viết nội dung chi tiết..." }),
    ],
    editorProps: {
      attributes: {
        class:
          "rich-editor prose prose-slate max-w-none min-h-64 px-4 py-4 focus:outline-none dark:prose-invert",
      },
    },
    onUpdate: ({ editor: current }) => onChange(current.getHTML()),
  });

  async function onFile(file: File | undefined) {
    if (!file || !editor) return;
    setUploading(true);
    try {
      const src = await uploadContentImage(file);
      editor.chain().focus().setImage({ src, alt: "" }).run();
      toast.success("Đã chèn ảnh");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Không tải được ảnh";
      toast.error(message);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border/60 bg-card" aria-disabled={disabled}>
      {editor ? (
        <Toolbar
          editor={editor}
          disabled={disabled}
          uploading={uploading}
          onPickImage={() => fileRef.current?.click()}
        />
      ) : null}
      <EditorContent editor={editor} />
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(event) => {
          void onFile(event.target.files?.[0]);
        }}
      />
    </div>
  );
}
