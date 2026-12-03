import Image from "next/image";

export function CoverImage({ src, alt }: { src: string; alt: string }) {
  if (!src) return null;
  return (
    <Image
      src={src}
      alt={alt}
      width={1600}
      height={900}
      className="mt-8 aspect-[16/9] w-full rounded-xl object-cover"
      priority
    />
  );
}
