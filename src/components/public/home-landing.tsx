import { BadgeCheck, Globe2, GraduationCap, Languages, Plane, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

const heroImage =
  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80";

const destinations = ["Nhật Bản", "CHLB Đức", "Hàn Quốc", "Đài Loan"];

const benefits = [
  {
    title: "Hồ sơ minh bạch",
    description: "Học phí, học bổng, lương và chi phí nào học viên phải trả đều được ghi trước khi ký.",
    icon: ShieldCheck,
  },
  {
    title: "Lộ trình theo nước",
    description: "Mỗi nước một mốc tiếng, hồ sơ và thời điểm nộp. Không gộp chung một mẫu cho mọi quốc gia.",
    icon: Globe2,
  },
  {
    title: "Đào tạo trước khi đi",
    description: "Tiếng Nhật, tiếng Đức và kỹ năng nghề được xếp lịch trước ngày phỏng vấn.",
    icon: Languages,
  },
];

const services = [
  {
    title: "Du học Nhật Bản",
    description: "Học bổng toàn phần và hệ đại học. Chốt học bạ, tiếng Nhật và kế hoạch học tập.",
    image: "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1200&q=80",
    href: "/du-hoc",
  },
  {
    title: "Nghề điều dưỡng Đức",
    description: "Ausbildung với hợp đồng ghi nơi thực tập, lương từng năm và bên trả học phí.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    href: "/du-hoc",
  },
  {
    title: "Đại học Hàn Quốc",
    description: "Chọn ngành sát học bạ, chuẩn bị TOPIK và hồ sơ trường theo từng kỳ tuyển.",
    image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=1200&q=80",
    href: "/du-hoc",
  },
  {
    title: "Vừa học vừa làm Đài Loan",
    description: "Cân giờ học, giờ làm thêm và ngân sách sinh hoạt trước khi nộp trường.",
    image: "https://images.unsplash.com/photo-1470004914212-05527e49370b?auto=format&fit=crop&w=1200&q=80",
    href: "/du-hoc",
  },
  {
    title: "Việc làm kỹ thuật",
    description: "Cơ khí, bán dẫn, xây dựng và điện công nghiệp. Lương và điều kiện ghi rõ trên đơn.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    href: "/viec-lam",
  },
  {
    title: "Cẩm nang hướng nghiệp",
    description: "Bài viết cho phụ huynh và học viên: hồ sơ, hợp đồng, ngân sách, thứ tự nên làm.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
    href: "/cam-nang",
  },
];

const paths = [
  { title: "Học bổng", detail: "Dành cho hồ sơ học thuật đều và tiếng đủ mức viết kế hoạch." },
  { title: "Đào tạo nghề", detail: "Vừa học vừa nhận lương. Hợp đồng là căn cứ, không phải lời hứa miệng." },
  { title: "Việc làm", detail: "Đơn khớp bằng cấp đang có. Đổi ngành khi xuất cảnh làm hồ sơ yếu." },
];

const steps = [
  "Chọn một nước và một hướng: du học, nghề hoặc việc làm.",
  "Đối chiếu học bạ, bằng cấp và sức khỏe với điều kiện thực tế.",
  "Học tiếng tới mức đọc nội quy và nói được một buổi phỏng vấn.",
  "Nộp hồ sơ khi đã có văn bản về chi phí, nơi học và nơi làm.",
];

const notes = [
  {
    quote: "Biết trước lương năm nhất và bên nào trả học phí. Không phải hỏi lại sau khi đã đóng hồ sơ.",
    role: "Học viên hướng điều dưỡng Đức",
  },
  {
    quote: "Kế hoạch học tập một trang, chỉ nói ngành và việc sẽ làm. Đỡ phải viết lại nhiều lần.",
    role: "Học viên hồ sơ học bổng Nhật Bản",
  },
  {
    quote: "Giờ làm thêm được tính cùng lịch học. Phụ huynh nhìn được khoản nào lương không bù nổi.",
    role: "Phụ huynh chương trình Đài Loan",
  },
];

const questions = [
  {
    question: "TH EDUINTERN nhận hồ sơ từ trình độ nào?",
    answer: "Tốt nghiệp THPT trở lên cho du học. Nghề điều dưỡng và đơn kỹ thuật cần bằng hoặc quá trình học khớp việc.",
  },
  {
    question: "Chi phí được báo lúc nào?",
    answer: "Trước khi ký. Học phí, chi phí hồ sơ, chỗ ở ước tính và khoản học viên tự trả được liệt kê thành từng dòng.",
  },
  {
    question: "Có vừa học tiếng vừa làm hồ sơ không?",
    answer: "Có. Lịch tiếng Nhật hoặc tiếng Đức gắn với mốc nộp hồ sơ, không để chung một câu “đang học tiếng”.",
  },
  {
    question: "Đơn việc làm có ghi mức lương không?",
    answer: "Có. Mỗi đơn đang mở ghi khoảng lương, số chỗ, điều kiện và hạn nộp.",
  },
];

export function HomeLanding() {
  return (
    <main>
      <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-sm font-medium text-primary">Du học · Đào tạo · Việc làm</p>
          <h1 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            Đi du học với hồ sơ rõ và lộ trình đúng nước
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
            TH EDUINTERN chuẩn bị hồ sơ du học, khóa tiếng và đơn việc làm cho Nhật Bản, Đức, Hàn Quốc và Đài Loan.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/du-hoc" className={cn(buttonVariants(), "h-11 px-5")}>
              Xem chương trình
            </Link>
            <Link href="/viec-lam" className={cn(buttonVariants({ variant: "outline" }), "h-11 bg-card px-5")}>
              Xem việc làm
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Quốc gia">
            {destinations.map((country) => (
              <li key={country} className="rounded-full border border-border/60 bg-card px-4 py-2 text-sm font-medium text-foreground">
                {country}
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-xl border border-border/60 bg-card">
          <Image
            src={heroImage}
            alt="Tân cử nhân tung mũ tốt nghiệp trước đường chân trời thành phố"
            width={1600}
            height={1200}
            priority
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-16 md:grid-cols-3 md:px-6">
        {benefits.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="rounded-xl border border-border/60 bg-card p-6">
              <span className="grid size-11 place-items-center rounded-lg bg-accent text-primary">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h2 className="mt-4 text-xl font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
            </article>
          );
        })}
      </section>

      <section className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 pb-16 md:grid-cols-2 md:px-6">
        <div className="overflow-hidden rounded-xl border border-border/60">
          <Image
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=80"
            alt="Sinh viên ngồi học nhóm ngoài khuôn viên"
            width={1400}
            height={1000}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-medium text-primary">Cách làm việc</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Một hướng, một bộ hồ sơ</h2>
          <ol className="mt-6 flex flex-col gap-4">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-3 text-sm leading-6">
                <span className="font-heading text-base font-semibold text-primary">{index + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-16 md:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary">Dịch vụ</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Chọn nước và hình thức học</h2>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.title} className="overflow-hidden rounded-xl border border-border/60 bg-card">
              <Image
                src={service.image}
                alt={service.title}
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{service.description}</p>
                <Link href={service.href} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-primary">
                  Xem chi tiết
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 pb-16 md:grid-cols-3 md:px-6">
        {paths.map((path) => (
          <article key={path.title} className="rounded-xl border border-border/60 bg-card p-6">
            <GraduationCap aria-hidden="true" className="size-5 text-primary" />
            <h2 className="mt-4 text-xl font-semibold">{path.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{path.detail}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 pb-16 md:grid-cols-[0.9fr_1.1fr] md:px-6">
        <div className="overflow-hidden rounded-xl border border-border/60">
          <Image
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1400&q=80"
            alt="Giảng đường với sinh viên đang nghe bài"
            width={1400}
            height={1000}
            className="h-full min-h-64 w-full object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-medium text-primary">Ghi nhận từ hồ sơ đã tư vấn</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Điều học viên cần thấy trên giấy</h2>
          <ul className="mt-6 flex flex-col gap-4">
            {notes.map((note) => (
              <li key={note.role} className="rounded-xl border border-border/60 bg-card p-5">
                <p className="text-sm leading-6">{note.quote}</p>
                <p className="mt-3 text-sm text-muted-foreground">{note.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl px-4 pb-16 md:px-6">
        <h2 className="text-3xl font-semibold tracking-tight">Câu hỏi trước khi nộp hồ sơ</h2>
        <div className="mt-6 divide-y divide-border/60 border-y border-border/60">
          {questions.map((item) => (
            <details key={item.question} className="group py-4">
              <summary className="cursor-pointer text-base font-medium">{item.question}</summary>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-20 md:px-6">
        <div className="grid items-center gap-6 overflow-hidden rounded-xl border border-border/60 bg-card md:grid-cols-2">
          <Image
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=80"
            alt="Sinh viên đi qua cổng trường đại học"
            width={1400}
            height={900}
            className="aspect-[16/10] h-full w-full object-cover"
          />
          <div className="px-6 py-8 md:px-8">
            <Plane aria-hidden="true" className="size-5 text-primary" />
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">Bắt đầu bằng một cuộc tư vấn</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Mang học bạ hoặc bằng cấp. TH EDUINTERN đối chiếu với một nước và một hướng, rồi nói rõ việc nào làm được ngay.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/du-hoc" className={cn(buttonVariants(), "h-11 px-5")}>
                <BadgeCheck aria-hidden="true" />
                Chương trình đang mở
              </Link>
              <Link href="/viec-lam" className={cn(buttonVariants({ variant: "outline" }), "h-11 px-5")}>
                Đơn việc làm
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
