import type { Metadata } from "next";
import { Suspense } from "react";

import { AdminHeader } from "@/components/admin/admin-header";
import { AdminSkeleton } from "@/components/admin/admin-skeleton";
import { AdminSidebar } from "@/components/admin/sidebar";
import { requireStaff } from "@/services/auth";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AdminGroupLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminFrame>{children}</AdminFrame>
    </Suspense>
  );
}

async function AdminFrame({ children }: { children: React.ReactNode }) {
  const user = await requireStaff();

  return (
    <div className="min-h-full bg-background md:pl-16 lg:pl-64">
      <AdminSidebar user={user} />
      <div className="flex min-h-full min-w-0 flex-col">
        <AdminHeader user={user} />
        <div className="flex-1 px-4 py-6 md:px-8">{children}</div>
      </div>
    </div>
  );
}
