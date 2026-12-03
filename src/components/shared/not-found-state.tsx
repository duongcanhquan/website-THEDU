import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

export function NotFoundState({
  title,
  description,
  href,
  action,
}: {
  title: string;
  description: string;
  href: string;
  action: string;
}) {
  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-heading text-sm font-semibold tracking-wide text-primary">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">{title}</h1>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
      <Link href={href} className={cn(buttonVariants(), "mt-8 h-11 px-5")}>
        {action}
      </Link>
    </main>
  );
}
