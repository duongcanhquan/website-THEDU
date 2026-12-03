import { sanitizeRichText } from "@/lib/html";

export function RichText({ html }: { html: string }) {
  const safe = sanitizeRichText(html);
  if (!safe) return null;

  return (
    <div
      className="rich-text prose prose-slate max-w-none dark:prose-invert"
      dangerouslySetInnerHTML={{ __html: safe }}
    />
  );
}
