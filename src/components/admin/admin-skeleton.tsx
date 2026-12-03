import { Skeleton } from "@/components/ui/skeleton";

export function AdminSkeleton() {
  return (
    <div className="min-h-full md:pl-16 lg:pl-64">
      <div className="flex h-16 items-center border-b border-border/60 px-4">
        <Skeleton className="h-6 w-40" />
      </div>
      <div className="grid gap-4 p-4 sm:grid-cols-2 xl:grid-cols-4 md:p-6">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-28 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
