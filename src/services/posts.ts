import { z } from "zod";

import { isAllowedImageUrl } from "@/lib/image-hosts";
import { richTextIsEmpty, sanitizeRichText } from "@/lib/html";
import { slugify } from "@/lib/slug";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { postSchema, type PostFormInput, type PostRecord } from "@/lib/validations/post";
import { requireStaff, requireStaffAction } from "@/services/auth";

const postRowSchema = postSchema.extend({
  thumbnail_url: z.string().nullable(),
});

function toPost(row: unknown): PostRecord | null {
  const parsed = postRowSchema.safeParse(row);
  if (!parsed.success) return null;
  return { ...parsed.data, thumbnail_url: parsed.data.thumbnail_url ?? "" };
}

function toPosts(rows: unknown): PostRecord[] {
  if (!Array.isArray(rows)) return [];
  return rows.flatMap((row) => {
    const post = toPost(row);
    return post ? [post] : [];
  });
}

const columns = "id, title, slug, excerpt, content, thumbnail_url, status, published_at, created_at";

const starterNews: PostRecord[] = [
  {
    id: "55555555-5555-4555-8555-555555555554",
    title: "Cao đẳng Bách Khoa và TH EDUINTERNS tiếp tục đồng hành",
    slug: "cao-dang-bach-khoa",
    excerpt: "Ngày 17/8/2026 hai bên tổ chức hội thảo thực tập Đài Loan. Tháng 11, công ty đăng ảnh lễ 20/11 tại trường.",
    content:
      "<p>Ngày 17/8/2026, Trường Cao đẳng Bách Khoa và Công ty TNHH TH EDUINTERNS tổ chức hội thảo giới thiệu thực tập tại Đài Loan. Bà Lê Thị Thanh Huyền trình bày chương trình. Sinh viên hỏi vị trí, kỹ năng và việc cần chuẩn bị.</p><p>Ngày 16/11/2026, công ty cảm ơn Ban Giám hiệu đã ghi nhận sự đồng hành. Lễ kỷ niệm 20/11 của trường diễn ra ngày 14/11/2026.</p>",
    thumbnail_url: "/news/bach-khoa.jpg",
    status: "published",
    published_at: "2026-11-16T12:53:00.000Z",
    created_at: "2026-11-16T12:53:00.000Z",
  },
  {
    id: "55555555-5555-4555-8555-555555555551",
    title: "Capella Taipei mở thêm chỗ thực tập khách sạn",
    slug: "capella-taipei",
    excerpt: "Ngày 10/11/2026, TH EDUINTERNS thông báo đồng hành với Capella Taipei, thuộc Capella Hotels and Resorts.",
    content:
      "<p>Ngày 10/11/2026, TH EDUINTERNS giới thiệu Capella Taipei là nơi thực tập cho sinh viên Việt Nam. Khách sạn thuộc Capella Hotels and Resorts.</p><p>Bài mô tả không gian sang và dịch vụ chăm từng khách. Sinh viên thực tập ở nhà hàng hoặc khách sạn, rèn tiếng, tác phong phục vụ và giờ làm. Bài chưa ghi số chỗ.</p>",
    thumbnail_url: "/news/capella.jpg",
    status: "published",
    published_at: "2026-11-10T10:31:00.000Z",
    created_at: "2026-11-10T10:31:00.000Z",
  },
  {
    id: "55555555-5555-4555-8555-555555555552",
    title: "InterContinental Taipei nhận thực tập sinh Việt Nam",
    slug: "intercontinental-taipei",
    excerpt: "Ngày 2/11/2026, chương trình tại InterContinental Taipei mở cơ hội cho 100 sinh viên.",
    content:
      "<p>Ngày 2/11/2026, TH EDUINTERNS thông báo đồng hành với InterContinental Taipei. Chương trình mở cơ hội cho 100 sinh viên Việt Nam thực tập khách sạn.</p><p>Số 100 là quy mô chương trình đã công bố, chưa phải danh sách tên từng bạn. Một chỗ chỉ chắc khi đã có giờ làm, bộ phận và thư nhận.</p>",
    thumbnail_url: "/news/intercontinental.jpg",
    status: "published",
    published_at: "2026-11-02T10:00:00.000Z",
    created_at: "2026-11-02T10:00:00.000Z",
  },
  {
    id: "55555555-5555-4555-8555-555555555553",
    title: "Ký thỏa thuận với Đại học Lâm nghiệp",
    slug: "ky-ket-dai-hoc-lam-nghiep",
    excerpt: "Ngày 1/11/2026, TH EDUINTERNS ký hợp tác với Trường Đại học Lâm nghiệp cho thực tập tại Đài Loan và Singapore.",
    content:
      "<p>Ngày 1/11/2026, TH EDUINTERNS ký thỏa thuận hợp tác với Trường Đại học Lâm nghiệp. Lễ ký dùng phông của trường và logo công ty.</p><p>Thỏa thuận mở thực tập tại Đài Loan và Singapore để sinh viên làm đúng ngành, rèn tiếng và có kinh nghiệm. Bài chưa ghi số chỗ hay mức trợ cấp.</p>",
    thumbnail_url: "/news/vnuf.jpg",
    status: "published",
    published_at: "2026-11-01T10:00:00.000Z",
    created_at: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "55555555-5555-4555-8555-555555555555",
    title: "Đại học Thành Đô ký hợp tác tại Job4Do 2025",
    slug: "dai-hoc-thanh-do-job4do",
    excerpt: "Ngày 23/8/2025, Đại học Thành Đô ký biên bản hợp tác với TH EDUINTERNS tại ngày hội việc làm Job4Do.",
    content:
      "<p>Ngày 23/8/2025, Trường Đại học Thành Đô ký biên bản ghi nhớ với Công ty TNHH TH EDUINTERNS trong Ngày hội việc làm Job4Do.</p><p>Hợp tác dành cho sinh viên du lịch và khách sạn, với thực tập tại khách sạn và nhà hàng ở Đài Loan hoặc Singapore. Hai bên trao đổi ngay tại ngày hội.</p>",
    thumbnail_url: "/news/thanhdo.jpg",
    status: "published",
    published_at: "2025-08-23T02:00:00.000Z",
    created_at: "2025-08-23T02:00:00.000Z",
  },
  {
    id: "55555555-5555-4555-8555-555555555556",
    title: "Palais de Chine ở Đài Bắc và Farglory Hotel ở Hoa Liên",
    slug: "palais-de-chine-va-farglory",
    excerpt: "Tháng 9/2026, TH EDUINTERNS giới thiệu Palais de Chine tại Đài Bắc và Farglory Hotel tại Hoa Liên.",
    content:
      "<p>Ngày 18/9/2026, TH EDUINTERNS giới thiệu Palais de Chine Hotel Taipei, thuộc LDC Hotels &amp; Resorts, khoảng 286 phòng. Sinh viên có thể thực tập ở nhà hàng, tiệc, buồng phòng hoặc bộ phận vận hành. Nhà hàng Le Palais trong khách sạn giữ 3 sao Michelin năm 2026, năm thứ chín liên tiếp.</p><p>Ngày 10/9/2026, công ty giới thiệu Farglory Hotel Hualien, khách sạn 5 sao ở Hoa Liên, phía đông Đài Loan. Việc thực tập ở nhà hàng, buồng phòng hoặc bộ phận giải trí. Hình minh họa của bài là Đài Bắc 101. Farglory Hotel nằm ở Hoa Liên, không phải tòa tháp này.</p>",
    thumbnail_url: "https://images.unsplash.com/photo-1621584728858-616080e4bd01?auto=format&fit=crop&w=1600&q=85",
    status: "published",
    published_at: "2026-09-18T10:00:00.000Z",
    created_at: "2026-09-18T10:00:00.000Z",
  },
  {
    id: "44444444-4444-4444-8444-444444444444",
    title: "Thực tập khách sạn tại Đài Loan và kỳ ngắn tại Singapore",
    slug: "thuc-tap-khach-san-dai-loan",
    excerpt: "An Ninh Thủ Đô ngày 17/06/2025 ghi nhận sinh viên thực tập tại Marriott và kỳ ba tháng tại Singapore.",
    content:
      "<p>Ngày 17/06/2025, An Ninh Thủ Đô đăng bài của Mai Hoa về chương trình thực tập của Công ty TNHH TH EDUINTERNS.</p><p>Tại Đài Loan, sinh viên vào nhà hàng và khách sạn. Bài báo nêu sinh viên Đại học Thương mại và Đại học Công nghiệp Hà Nội đã thực tập tại khách sạn Marriott 5 sao. Công ty kết hợp với Tập đoàn 1111.</p><p>Tại Singapore, kỳ thực tập kéo dài ba tháng và đúng ngành đang học. Nơi thực tập gồm Paradise Group, Resorts World Sentosa và ISS.</p><p>Doanh nghiệp hỗ trợ trợ cấp theo ngành, kèm ăn ở và bảo hiểm. TH EDUINTERNS tư vấn, làm hồ sơ, xin visa, dạy ngôn ngữ và văn hóa, rồi theo dõi suốt kỳ. Bài báo không đưa một mức trợ cấp cho mọi ngành.</p><p>Người đứng đầu công ty là bà Lê Thị Thanh Huyền. Trụ sở tại 80/172 đường Phú Diễn, Bắc Từ Liêm, Hà Nội. Điện thoại 094 343 26 26.</p><p><a href=\"https://anninhthudo.vn/th-eduinterns-trao-co-hoi-thuc-tap-tai-nuoc-ngoai-cho-sinh-vien-post614943.antd\">Đọc bài trên An Ninh Thủ Đô</a></p>",
    thumbnail_url: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1600&q=85",
    status: "published",
    published_at: "2026-12-03T12:00:00.000Z",
    created_at: "2026-12-03T12:00:00.000Z",
  },
  {
    id: "11111111-1111-4111-8111-111111111111",
    title: "Học tiếng Hoa trước khi vào trường Đài Loan",
    slug: "hoa-ngu-cua-vao-truong",
    excerpt: "Tiếng chưa đủ thì học khóa Hoa ngữ trước, rồi mới chọn cao đẳng hoặc đại học.",
    content:
      "<p>Trường Đài Loan xem học bạ và khả năng nghe giảng. Người mới thường học khóa Hoa ngữ để đạt mức tiếng yêu cầu, sau đó mới nộp ngành.</p><p>Trước khi đóng tiền, hãy tách ba khoản: học phí, chỗ ở và sinh hoạt. Đừng gộp thành một số.</p>",
    thumbnail_url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=85",
    status: "published",
    published_at: "2026-12-03T00:00:00.000Z",
    created_at: "2026-12-03T00:00:00.000Z",
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    title: "Thực tập không phải hợp đồng lao động",
    slug: "thuc-tap-khac-hop-dong",
    excerpt: "Một chỗ thực tập chỉ tính khi đã có tên công ty, giờ làm và người hướng dẫn.",
    content:
      "<p>Thực tập dành cho sinh viên còn liên quan đến nhà trường. Giấy thực tập khác hợp đồng lao động.</p><p>Trước ngày bay, bạn cần biết tên công ty, thành phố, giờ làm và người hướng dẫn.</p>",
    thumbnail_url: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1600&q=85",
    status: "published",
    published_at: "2026-12-03T00:00:00.000Z",
    created_at: "2026-12-03T00:00:00.000Z",
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    title: "Hợp đồng lao động cần ghi rõ trước khi ký",
    slug: "sau-dong-tren-hop-dong",
    excerpt: "Lương, giờ làm, bảo hiểm, chỗ ở, thời hạn và ngày về phải có trên giấy trước khi ký.",
    content:
      "<p>Đừng ký khi mới nghe lời hứa. Hãy đọc hợp đồng và hỏi lại chỗ nào chưa hiểu.</p><p>Hợp đồng cần có lương và phụ cấp, giờ làm, bảo hiểm, chỗ ở, thời hạn và điều kiện về nước. Thiếu mục nào thì chưa nên ký.</p>",
    thumbnail_url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1600&q=85",
    status: "published",
    published_at: "2026-12-03T00:00:00.000Z",
    created_at: "2026-12-03T00:00:00.000Z",
  },
];

function byNewest(posts: PostRecord[]) {
  return posts.toSorted((a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? ""));
}

export async function listPublishedPosts(): Promise<PostRecord[]> {
  if (!isSupabaseConfigured()) return byNewest(starterNews);
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select(columns)
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (error || !data) return [];
  return toPosts(data);
}

export async function getPublishedPost(slug: string): Promise<PostRecord | null> {
  if (!isSupabaseConfigured()) return starterNews.find((post) => post.slug === slug) ?? null;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select(columns)
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error || !data) return null;
  return toPost(data);
}

export async function listAdminPosts(): Promise<PostRecord[]> {
  await requireStaff();
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data, error } = await supabase.from("posts").select(columns).order("created_at", { ascending: false });
  if (error || !data) return [];
  return toPosts(data);
}

export async function getPost(id: string): Promise<PostRecord | null> {
  await requireStaff();
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.from("posts").select(columns).eq("id", id).maybeSingle();
  if (error || !data) return null;
  return toPost(data);
}

async function nextSlug(title: string): Promise<string> {
  const supabase = await createClient();
  const root = slugify(title);
  for (let index = 0; index < 20; index += 1) {
    const candidate = index === 0 ? root : `${root}-${index + 1}`;
    const { data } = await supabase.from("posts").select("id").eq("slug", candidate).maybeSingle();
    if (!data) return candidate;
  }
  return `${root}-${crypto.randomUUID().slice(0, 8)}`;
}

export async function savePost(
  input: PostFormInput,
): Promise<{ ok: true; id: string; slug: string } | { ok: false; error: string }> {
  const access = await requireStaffAction();
  if (!access.ok) return access;
  if (input.thumbnail_url && !isAllowedImageUrl(input.thumbnail_url)) {
    return { ok: false, error: "Ảnh phải nằm trên Unsplash hoặc Cloudflare R2 của dự án" };
  }
  const content = sanitizeRichText(input.content);
  if (richTextIsEmpty(content)) return { ok: false, error: "Nội dung không được để trống" };

  const supabase = await createClient();
  let publishedAt: string | null = null;
  if (input.id) {
    const { data } = await supabase.from("posts").select("published_at").eq("id", input.id).maybeSingle();
    const current = z.object({ published_at: z.string().nullable() }).safeParse(data);
    publishedAt = current.success ? current.data.published_at : null;
  }
  if (input.status === "published" && !publishedAt) publishedAt = new Date().toISOString();

  const payload = {
    title: input.title,
    excerpt: input.excerpt,
    thumbnail_url: input.thumbnail_url || null,
    content,
    status: input.status,
    published_at: publishedAt,
  };

  if (input.id) {
    const { data, error } = await supabase
      .from("posts")
      .update(payload)
      .eq("id", input.id)
      .select("id, slug")
      .maybeSingle();
    const saved = z.object({ id: z.uuid(), slug: z.string() }).safeParse(data);
    if (error || !saved.success) return { ok: false, error: "Không lưu được bài viết" };
    return { ok: true, id: saved.data.id, slug: saved.data.slug };
  }

  const slug = await nextSlug(input.title);
  const { data, error } = await supabase.from("posts").insert({ ...payload, slug }).select("id, slug").single();
  const saved = z.object({ id: z.uuid(), slug: z.string() }).safeParse(data);
  if (error || !saved.success) return { ok: false, error: "Không tạo được bài viết" };
  return { ok: true, id: saved.data.id, slug: saved.data.slug };
}

export async function deletePost(id: string): Promise<{ ok: true; slug: string } | { ok: false; error: string }> {
  const access = await requireStaffAction();
  if (!access.ok) return access;
  const supabase = await createClient();
  const { data, error } = await supabase.from("posts").delete().eq("id", id).select("slug").maybeSingle();
  const removed = z.object({ slug: z.string() }).safeParse(data);
  if (error || !removed.success) return { ok: false, error: "Không xóa được bài viết" };
  return { ok: true, slug: removed.data.slug };
}
