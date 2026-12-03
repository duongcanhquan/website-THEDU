import type { Metadata } from "next";

import { ContactForm } from "@/components/public/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ứng tuyển và liên hệ",
  description: `Gửi hồ sơ du học, thực tập hoặc lao động tại Đài Loan. ${site.name} ghi nhận và phản hồi.`,
};

export default function ContactPage() {
  return (
    <main className="page-shell grid gap-8 py-3 sm:py-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.1fr)] lg:items-start">
      <header className="max-w-xl">
        <p className="text-sm font-semibold tracking-wide text-primary uppercase">Liên hệ</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance text-foreground">Gửi hồ sơ, chúng tôi sẽ gọi lại</h1>
        <p className="mt-4 text-lg leading-8 text-foreground">
          Chọn du học, thực tập hoặc lao động. Viết rõ bậc học hoặc ngành bạn muốn làm. {site.name} lưu hồ sơ và có người gọi lại.
        </p>
        <address className="mt-6 flex flex-col gap-1 text-base text-foreground not-italic">
          <span>{site.address}</span>
          <a className="inline-flex min-h-11 items-center text-primary hover:underline" href={site.phoneHref}>
            {site.phone}
          </a>
          <a className="inline-flex min-h-11 items-center text-primary hover:underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <a className="inline-flex min-h-11 items-center text-primary hover:underline" href={site.website}>
            {site.websiteLabel}
          </a>
        </address>
      </header>
      <div className="glass rounded-[1.75rem] p-5 sm:p-8">
        <ContactForm />
      </div>
    </main>
  );
}
