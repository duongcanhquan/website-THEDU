import Image from "next/image";

export function BrandMark({ className = "size-9" }: { className?: string }) {
  return <Image src="/brand/mark.png" alt="" width={80} height={64} className={className} />;
}
