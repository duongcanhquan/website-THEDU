import { Suspense } from "react";

import { AccessNotice } from "@/components/shared/access-notice";
import { Footer } from "@/components/shared/footer";
import { Navbar } from "@/components/shared/navbar";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="public-canvas flex min-h-full flex-1 flex-col">
      <Suspense fallback={<div className="page-shell pt-3"><div className="h-16 rounded-2xl bg-white/70" /></div>}>
        <Navbar />
      </Suspense>
      <Suspense fallback={null}>
        <AccessNotice />
      </Suspense>
      <div className="flex-1">{children}</div>
      <Suspense fallback={<div className="page-shell pb-4"><div className="h-24 rounded-[1.5rem] bg-white/70" /></div>}>
        <Footer />
      </Suspense>
    </div>
  );
}
