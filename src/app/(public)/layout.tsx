import { Suspense } from "react";

import { AccessNotice } from "@/components/shared/access-notice";
import { Footer } from "@/components/shared/footer";
import { Navbar } from "@/components/shared/navbar";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <Suspense fallback={null}>
        <AccessNotice />
      </Suspense>
      <div className="flex-1">{children}</div>
      <Footer />
    </>
  );
}
