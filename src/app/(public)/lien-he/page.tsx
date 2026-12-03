import type { Metadata } from "next";

import { ContactForm } from "@/components/public/contact-form";

export const metadata: Metadata = {
  title: "Ứng tuyển và liên hệ",
  description: "Gửi hồ sơ du học, thực tập hoặc lao động tại Đài Loan. TH EDUINTERN ghi nhận và phản hồi.",
};

export default function ContactPage() {
  return (
    <main className="page-shell grid gap-8 py-3 sm:py-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.1fr)] lg:items-start">
      <header className="max-w-xl">
        <p className="text-sm font-semibold tracking-wide text-primary uppercase">Liên hệ</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance text-foreground">Gửi hồ sơ để được ghi nhận</h1>
        <p className="mt-4 text-lg leading-8 text-foreground">
          Chọn du học, thực tập hoặc lao động. Viết rõ bậc học hoặc ngành muốn làm. Hồ sơ vào danh sách của TH EDUINTERN, không gửi đi nơi khác trước khi có người phụ trách gọi lại.
        </p>
      </header>
      <div className="glass rounded-[1.75rem] p-5 sm:p-8">
        <ContactForm />
      </div>
    </main>
  );
}
