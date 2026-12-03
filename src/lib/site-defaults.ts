import { photos } from "@/components/public/photos";
import { site } from "@/lib/site";
import type { SiteBlock, SitePage, SiteSlot } from "@/types/site-content";

function block(
  page: SitePage,
  slot: SiteSlot,
  sort: number,
  fields: Pick<SiteBlock, "title"> & Partial<Omit<SiteBlock, "id" | "page" | "slot" | "sort_order" | "title">>,
): SiteBlock {
  return {
    id: `${page}-${slot}-${sort}`,
    page,
    slot,
    sort_order: sort,
    kicker: fields.kicker ?? "",
    title: fields.title,
    body: fields.body ?? "",
    image_url: fields.image_url ?? "",
    image_alt: fields.image_alt ?? "",
    href: fields.href ?? "",
  };
}

export const defaultBlocks: SiteBlock[] = [
  block("home", "hero", 0, { title: "Đài Bắc lúc chiều", image_url: photos.taipei, image_alt: "Đài Bắc 101 dưới trời hoàng hôn" }),
  block("home", "hero", 1, { title: "Tháp 101", image_url: photos.skyline, image_alt: "Đài Bắc 101 giữa các tòa nhà" }),
  block("home", "hero", 2, { title: "Du học", image_url: photos.learner, image_alt: "Sinh viên châu Á đang học trên máy tính" }),
  block("home", "hero", 3, { title: "Thực tập", image_url: photos.meeting, image_alt: "Hai người đang trao đổi trước máy tính" }),
  block("home", "hero", 4, { title: "Lao động", image_url: photos.circuit, image_alt: "Đôi tay lắp bảng mạch điện tử" }),
  block("home", "door", 0, { title: "Du học", body: "Học tiếng Hoa rồi vào trường", href: "/du-hoc", image_url: photos.portrait, image_alt: "Chân dung sinh viên châu Á" }),
  block("home", "door", 1, { title: "Thực tập", body: "Làm thử tại doanh nghiệp", href: "/thuc-tap", image_url: photos.hands, image_alt: "Các bàn tay của một nhóm làm việc" }),
  block("home", "door", 2, { title: "Lao động", body: "Đi làm theo hợp đồng rõ lương", href: "/viec-lam", image_url: photos.welder, image_alt: "Thợ hàn đang làm việc trong xưởng" }),
  block("home", "strip", 0, { title: "Lớp tiếng Hoa", image_url: photos.books, image_alt: "Sách mở và vở ghi trên bàn học" }),
  block("home", "strip", 1, { title: "Buổi thực tập", image_url: photos.coffee, image_alt: "Sách và tách cà phê trên bàn" }),
  block("home", "strip", 2, { title: "Ca chăm sóc", image_url: photos.ward, image_alt: "Phòng chăm sóc với đèn mổ" }),
  block("home", "strip", 3, { title: "Soạn hồ sơ", image_url: photos.writing, image_alt: "Bàn tay đang viết trên giấy" }),
  block("home", "place", 0, { title: "Thư viện", image_url: photos.aisle, image_alt: "Người đang tìm sách trong thư viện" }),
  block("home", "place", 1, { title: "Chăm sóc", image_url: photos.stethoscope, image_alt: "Ống nghe đặt cạnh máy tính" }),
  block("home", "place", 2, { title: "Kệ sách", image_url: photos.curve, image_alt: "Thư viện nhiều tầng với kệ sách cong" }),
  block("home", "place", 3, { title: "Chồng sách", image_url: photos.stack, image_alt: "Chồng sách nhiều màu" }),
  block("dai-loan", "heading", 0, {
    kicker: "Đài Loan",
    title: "Đất nước để học, thực tập và đi làm",
    body: "Một hòn đảo gần Việt Nam: thành phố bên biển, núi ở giữa, trường và xưởng nằm trong cùng một nhịp sống. Dưới đây là hành trình từ đất nước, đến lớp học, rồi đến hợp đồng.",
  }),
  block("dai-loan", "beat", 0, {
    kicker: "Đất nước",
    title: "Đảo có núi giữa và biển xung quanh",
    body: "Đài Loan nằm trên eo biển, cách Việt Nam một chuyến bay ngắn. Núi chạy dọc giữa đảo, đồng bằng và cảng nằm ven biển. Người Việt thường vào Đài Bắc, Đài Trung hoặc Cao Hùng để học, thực tập hoặc đi làm.",
    image_url: photos.taipei,
    image_alt: "Đài Bắc 101 nhìn từ thành phố",
  }),
  block("dai-loan", "beat", 1, {
    kicker: "Đài Bắc",
    title: "Tháp 101, tàu điện và núi phía sau",
    body: "Đài Bắc là nơi nhiều người mới đến nhất. Tháp 101 đứng giữa các tòa nhà, núi hiện ngay phía sau phố. Đi lại bằng tàu điện và xe buýt. Người mới cần tiếng Hoa căn bản để hỏi đường, mua đồ và nói chuyện với chủ nhà.",
    image_url: photos.skyline,
    image_alt: "Đài Bắc 101 giữa thành phố",
  }),
  block("dai-loan", "beat", 2, {
    kicker: "Thành phố",
    title: "Đài Trung và Cao Hùng là hai lựa chọn khác",
    body: "Đài Trung nằm giữa đảo, gần khu công nghiệp và nhiều trường. Cao Hùng là thành phố cảng phía nam, có xưởng và việc làm theo ca. Hãy chọn thành phố theo trường hoặc nhà máy, đừng chọn chỉ vì một bức ảnh đẹp.",
    image_url: photos.grads,
    image_alt: "Sinh viên tốt nghiệp tại một thành phố châu Á",
  }),
  block("dai-loan", "beat", 3, {
    kicker: "Du học",
    title: "Từ lớp tiếng Hoa đến cao đẳng, đại học",
    body: "Người mới thường học khóa Hoa ngữ trước, rồi vào cao đẳng hoặc đại học. Học phí, nhà ở và trình độ tiếng cần được báo riêng. Không gộp thành một số tiền cho mọi ngành.",
    image_url: photos.books,
    image_alt: "Sách mở và vở ghi trên bàn học",
  }),
  block("dai-loan", "beat", 4, {
    kicker: "Thực tập",
    title: "Làm thử trong doanh nghiệp trước khi ký dài hạn",
    body: "Thực tập cho bạn thấy giờ làm, người hướng dẫn và việc được giao. Có nhóm ở văn phòng, có nhóm ở xưởng. Đây là bước giữa nhà trường và hợp đồng lao động, hợp với người muốn thử môi trường thật.",
    image_url: photos.meeting,
    image_alt: "Hai người đang trao đổi trước máy tính",
  }),
  block("dai-loan", "beat", 5, {
    kicker: "Lao động",
    title: "Xưởng, điện tử, thực phẩm và chăm sóc",
    body: "Việc làm thường gặp ở sản xuất, điện tử, chế biến thực phẩm và chăm sóc. Hợp đồng phải có lương, giờ làm, chỗ ở, bảo hiểm và ngày về. Chỉ đi khi hồ sơ đúng việc. Lời mời chưa ghi những mục này thì chưa đủ.",
    image_url: photos.welder,
    image_alt: "Thợ hàn đang làm việc trong xưởng",
  }),
  block("dai-loan", "beat", 6, {
    kicker: "Đời sống",
    title: "Ngày làm việc và ngày nghỉ",
    body: "Ngày thường là ca học hoặc ca làm. Cuối tuần là chợ, tàu điện và phố ăn. Chi phí nhà ở khác nhau giữa Đài Bắc và các thành phố phía nam. Nên hỏi rõ tiền nhà, tiền ăn và cách gửi tiền về trước khi nhận lời.",
    image_url: photos.portrait,
    image_alt: "Chân dung sinh viên châu Á",
  }),
  block("dai-loan", "beat", 7, {
    kicker: "Tiềm năng",
    title: "Gần Việt Nam, điều kiện vào còn rõ",
    body: "Với người Việt, Đài Loan gần về đường bay và quen cách làm theo ca. Chuẩn bị tiếng Hoa, sức khỏe và giấy tờ đúng hạn thì có thể vào trường, xưởng hoặc hợp đồng chăm sóc.",
    image_url: photos.ward,
    image_alt: "Phòng chăm sóc với đèn mổ",
  }),
  block("gioi-thieu", "heading", 0, { kicker: "Vươn ra thế giới", title: "Đồng hành cùng sinh viên ra thực tập" }),
  block("gioi-thieu", "beat", 0, {
    kicker: "Công ty",
    title: "Đứng đầu là bà Lê Thị Thanh Huyền",
    body: "Công ty TNHH TH EDUINTERNS muốn sinh viên thực tập đúng ngành đang học ở Việt Nam. Mục tiêu là để các bạn biết mình hợp việc nào trước khi ký hợp đồng dài hạn.",
    image_url: photos.portrait,
    image_alt: "Chân dung sinh viên châu Á",
  }),
  block("gioi-thieu", "beat", 1, {
    kicker: "Đài Loan",
    title: "Nhà hàng và khách sạn",
    body: "Theo An Ninh Thủ Đô, sinh viên Đại học Thương mại và Đại học Công nghiệp Hà Nội đã thực tập tại Marriott 5 sao. Công ty đang kết nối thêm Palais de Chine, Capella Taipei, InterContinental Taipei và Farglory Hotel ở Hoa Liên. Nhà hàng Le Palais giữ 3 sao Michelin năm 2026.",
    image_url: photos.taipei,
    image_alt: "Đài Bắc 101 dưới trời hoàng hôn",
  }),
  block("gioi-thieu", "beat", 2, {
    kicker: "Singapore",
    title: "Thực tập 3 tháng đúng ngành đang học",
    body: "Sinh viên thực tập 3 tháng tại Paradise Group, Resorts World Sentosa hoặc ISS, đúng ngành đang học. Doanh nghiệp hỗ trợ trợ cấp theo ngành, kèm ăn ở và bảo hiểm. Mỗi ngành một mức, không có một số tiền cho tất cả.",
    image_url: photos.meeting,
    image_alt: "Hai người đang trao đổi trước máy tính",
  }),
  block("gioi-thieu", "beat", 3, {
    kicker: "Đồng hành",
    title: "Từ hồ sơ đến ngày về",
    body: "Công ty tư vấn, làm hồ sơ, xin visa, dạy ngôn ngữ và văn hóa, rồi theo dõi suốt kỳ thực tập. Du học và đi làm theo hợp đồng vẫn tập trung ở Đài Loan.",
    image_url: photos.laptop,
    image_alt: "Hai người đang chỉ vào màn hình máy tính",
  }),
  block("du-hoc", "heading", 0, { kicker: "Du học Đài Loan", title: "Chương trình đang mở" }),
  block("du-hoc", "banner", 0, { title: "Bàn học", image_url: photos.books, image_alt: "Sách mở và vở ghi trên bàn học" }),
  block("du-hoc", "banner", 1, { title: "Viết hồ sơ", image_url: photos.writing, image_alt: "Bàn tay đang viết trên giấy" }),
  block("du-hoc", "banner", 2, { title: "Tốt nghiệp", image_url: photos.grads, image_alt: "Sinh viên tốt nghiệp tại một thành phố châu Á" }),
  block("du-hoc", "banner", 3, { title: "Đài Bắc", image_url: photos.taipei, image_alt: "Đài Bắc 101 dưới trời hoàng hôn" }),
  block("thuc-tap", "heading", 0, { kicker: "Thực tập", title: "Làm việc trong doanh nghiệp Đài Loan" }),
  block("thuc-tap", "banner", 0, { title: "Văn phòng", image_url: photos.meeting, image_alt: "Hai người đang trao đổi trước máy tính" }),
  block("thuc-tap", "banner", 1, { title: "Xưởng", image_url: photos.welder, image_alt: "Thợ hàn đang làm việc trong xưởng" }),
  block("thuc-tap", "banner", 2, { title: "Chăm sóc", image_url: photos.ward, image_alt: "Phòng chăm sóc với đèn mổ" }),
  block("thuc-tap", "card", 0, { title: "Văn phòng và dịch vụ", image_url: photos.hands, image_alt: "Các bàn tay của một nhóm làm việc" }),
  block("thuc-tap", "card", 1, { title: "Xưởng và kỹ thuật", image_url: photos.circuit, image_alt: "Đôi tay lắp bảng mạch điện tử" }),
  block("thuc-tap", "card", 2, { title: "Chăm sóc", image_url: photos.stethoscope, image_alt: "Ống nghe đặt cạnh máy tính" }),
  block("viec-lam", "heading", 0, { kicker: "Lao động Đài Loan", title: "Đơn đang tuyển" }),
  block("viec-lam", "banner", 0, { title: "Xưởng", image_url: photos.welder, image_alt: "Thợ hàn đang làm việc trong xưởng" }),
  block("viec-lam", "banner", 1, { title: "Chăm sóc", image_url: photos.stethoscope, image_alt: "Ống nghe đặt cạnh máy tính" }),
  block("viec-lam", "banner", 2, { title: "Doanh nghiệp", image_url: photos.hands, image_alt: "Các bàn tay của một nhóm làm việc" }),
  block("viec-lam", "banner", 3, { title: "Đài Bắc", image_url: photos.skyline, image_alt: "Đài Bắc 101" }),
  block("cam-nang", "heading", 0, { kicker: "Cẩm nang", title: "Đài Loan, từng việc một" }),
  block("cam-nang", "banner", 0, { title: "Bàn học", image_url: photos.coffee, image_alt: "Sách và tách cà phê trên bàn" }),
  block("cam-nang", "banner", 1, { title: "Hồ sơ", image_url: photos.writing, image_alt: "Bàn tay đang viết trên giấy" }),
  block("cam-nang", "banner", 2, { title: "Thư viện", image_url: photos.aisle, image_alt: "Người đang tìm sách trong thư viện" }),
  block("site", "contact", 0, { title: site.name, body: site.description }),
];

export function blocksFor(rows: SiteBlock[], page: SitePage, slot: SiteSlot): SiteBlock[] {
  const stored = rows
    .filter((row) => row.page === page && row.slot === slot)
    .sort((a, b) => a.sort_order - b.sort_order);
  if (stored.length > 0) return stored;
  return defaultBlocks.filter((row) => row.page === page && row.slot === slot);
}

export function toSlides(rows: SiteBlock[]): { src: string; alt: string; label: string }[] {
  return rows.flatMap((row) => (row.image_url ? [{ src: row.image_url, alt: row.image_alt || row.title, label: row.title }] : []));
}
