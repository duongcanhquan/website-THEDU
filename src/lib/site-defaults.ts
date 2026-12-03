import { photos } from "@/components/public/photos";
import { internClose, internOpen, internPlacesStory, studyClose, studyLevels, studyOpen, workClose, workJobs, workOpen, type PathStep } from "@/lib/path-stories";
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

function storyBlocks(page: SitePage, steps: PathStep[]): SiteBlock[] {
  return steps.map((step, index) =>
    block(page, "beat", index, {
      kicker: step.kicker,
      title: step.title,
      body: [step.text, ...step.points.map((point) => `- ${point}`)].join("\n"),
      image_url: step.image,
      image_alt: step.alt,
    }),
  );
}

export const defaultBlocks: SiteBlock[] = [
  block("home", "heading", 0, {
    kicker: site.name,
    title: "Du học, thực tập và lao động tại Đài Loan",
    body: "Tư vấn du học, thực tập và hợp đồng lao động. Hồ sơ, học phí và điều kiện được ghi rõ trước khi xuất cảnh.",
    href: "/dai-loan",
  }),
  block("home", "heading", 1, {
    kicker: "Ứng tuyển",
    title: "Gửi hồ sơ để được gọi lại",
    body: "Sau khi nhận hồ sơ, nhân viên gọi lại đúng số điện thoại đã để lại.",
    href: "/lien-he",
  }),
  block("home", "hero", 0, { kicker: "Đài Bắc", title: "Đài Bắc lúc chiều", image_url: photos.taipei, image_alt: "Đài Bắc 101 dưới trời hoàng hôn" }),
  block("home", "hero", 1, { kicker: "Đài Bắc", title: "Taipei 101", image_url: photos.skyline, image_alt: "Đài Bắc 101 giữa các tòa nhà" }),
  block("home", "hero", 2, { kicker: "Chợ đêm", title: "Chợ đêm Đài Bắc", image_url: photos.market, image_alt: "Quầy trà sữa trân châu tại chợ đêm Đài Bắc" }),
  block("home", "hero", 3, { kicker: "Nhà hàng", title: "Phục vụ nhà hàng", image_url: photos.dining, image_alt: "Phòng ăn nhà hàng, bàn đã đặt đĩa và ly" }),
  block("home", "hero", 4, { kicker: "Xưởng", title: "Thực hành tại xưởng", image_url: photos.welder, image_alt: "Người đội mũ hàn, đang hàn kim loại trong xưởng" }),
  block("home", "door", 0, { kicker: "Du học", title: "Du học", body: "Khóa tiếng Hoa, cao đẳng nghề hoặc đại học. Học phí, tiền nhà và sinh hoạt tính riêng.", href: "/du-hoc", image_url: photos.learner, image_alt: "Bạn trẻ đeo tai nghe, ngồi học trước máy tính" }),
  block("home", "door", 1, { kicker: "Thực tập", title: "Thực tập", body: "Dành cho sinh viên chưa tốt nghiệp. Thư nhận ghi việc, giờ làm và người hướng dẫn.", href: "/thuc-tap", image_url: photos.dining, image_alt: "Phòng ăn nhà hàng, bàn đã đặt đĩa và ly" }),
  block("home", "door", 2, { kicker: "Lao động", title: "Lao động", body: "Hợp đồng ghi lương, ca, bảo hiểm, chỗ ở và ngày về nước.", href: "/viec-lam", image_url: photos.welder, image_alt: "Người đội mũ hàn, đang hàn kim loại trong xưởng" }),
  block("home", "strip", 0, { title: "Chợ đêm Đài Bắc", image_url: photos.market, image_alt: "Quầy trà sữa trân châu tại chợ đêm Đài Bắc" }),
  block("home", "strip", 1, { title: "Phục vụ nhà hàng", image_url: photos.dining, image_alt: "Phòng ăn nhà hàng, bàn đã đặt đĩa và ly" }),
  block("home", "strip", 2, { title: "Chăm sóc người cao tuổi", image_url: photos.care, image_alt: "Người trẻ ngồi trò chuyện và nắm tay một cụ bà" }),
  block("home", "strip", 3, { title: "Ký hồ sơ trước khi đi", image_url: photos.sign, image_alt: "Người cầm bút ký lên tờ giấy" }),
  block("home", "place", 0, { title: "Đài Bắc", image_url: photos.taipei, image_alt: "Đài Bắc 101 dưới trời hoàng hôn" }),
  block("home", "place", 1, { title: "Chợ đêm", image_url: photos.market, image_alt: "Quầy trà sữa trân châu tại chợ đêm Đài Bắc" }),
  block("home", "place", 2, { title: "Hồ Nhật Nguyệt", image_url: photos.lake, image_alt: "Hồ Nhật Nguyệt buổi sớm, tháp Từ Ân trên đồi" }),
  block("home", "place", 3, { title: "Cửu Phần", image_url: photos.jiufen, image_alt: "Phố Cửu Phần với đèn lồng đỏ trên lối dốc" }),
  block("dai-loan", "heading", 0, {
    kicker: "Đài Loan",
    title: "Đất nước, con người và văn hóa",
    body: "Đảo có núi ở giữa, đồng bằng phía tây và biển phía đông. Bốn vùng thường được nhắc là Đài Bắc, Đài Trung, Cao Hùng và Hoa Liên.",
  }),
  block("dai-loan", "beat", 0, {
    kicker: "Đất nước",
    title: "Núi ở giữa, biển bốn phía",
    body: "Đài Loan là một hòn đảo trên eo biển, cách Việt Nam một chuyến bay ngắn. Núi chạy suốt chiều dài đảo. Phía tây là đồng bằng, thành phố và cảng. Phía đông là vách đá xuống Thái Bình Dương. Đài Bắc ở mũi bắc, Đài Trung ở giữa, Cao Hùng ở mũi nam.",
    image_url: photos.skyline,
    image_alt: "Đài Bắc 101 dưới trời hoàng hôn",
  }),
  block("dai-loan", "beat", 1, {
    kicker: "Hoa Liên",
    title: "Đường xuyên đảo cắt qua rừng Taroko",
    body: "Phía đông, đường xuyên đảo đi trong vườn quốc gia Taroko. Một bên là vách đá, một bên là rừng thông đổ xuống thung lũng. Hẻm Taroko nổi tiếng vì đá cẩm thạch, và tên hẻm gắn với người Truku, dân tộc bản địa sống ở vùng núi Hoa Liên.",
    image_url: photos.taroko,
    image_alt: "Đường xuyên đảo trong vườn quốc gia Taroko, Hoa Liên",
  }),
  block("dai-loan", "beat", 2, {
    kicker: "Hồ Nhật Nguyệt",
    title: "Hồ giữa núi, quê của người Thao",
    body: "Hồ Nhật Nguyệt nằm ở Nam Đầu, giữa vòng núi. Buổi sớm nước yên, mây kéo ngang đỉnh, tháp Từ Ân đứng trên đồi và thuyền neo ở bến mái ngói. Người Thao sống quanh hồ từ lâu, là một trong các dân tộc Nam Đảo của đảo.",
    image_url: photos.lake,
    image_alt: "Hồ Nhật Nguyệt buổi sớm, tháp Từ Ân trên đồi",
  }),
  block("dai-loan", "beat", 3, {
    kicker: "Đồi trà",
    title: "Trà ô long trên sườn núi",
    body: "Trà ô long được trồng trên sườn núi và thường uống khi ngồi lại với nhau. Đồi trà Miêu Không nằm ngay phía trên Đài Bắc: bậc xanh chạy theo sườn, sương còn đọng buổi sáng. Alishan và vùng quanh hồ cũng là đất trà.",
    image_url: photos.tea,
    image_alt: "Đồi trà bậc thang ở Miêu Không, phía trên Đài Bắc",
  }),
  block("dai-loan", "beat", 4, {
    kicker: "Đền",
    title: "Đền Longshan nằm giữa phố",
    body: "Đền không tách khỏi đường phố. Đền Longshan ở Vạn Hoa, Đài Bắc, do người Mân Nam lập từ những năm 1730, rồi xây lại sau chiến tranh. Mái ngói đỏ, rồng trên nóc, cửa mở ra đường xe. Người trong khu vào thắp hương cho Quán Âm, Mazu và việc nhà.",
    image_url: photos.temple,
    image_alt: "Đền Longshan ở Vạn Hoa, mái ngói đỏ giữa phố Đài Bắc",
  }),
  block("dai-loan", "beat", 5, {
    kicker: "Cửu Phần",
    title: "Phố núi, đèn lồng và biển phía dưới",
    body: "Cửu Phần là phố cũ trên núi phía bắc, trước kia là làng mỏ vàng. Lối đi dốc, nhà gỗ, biển hiệu chữ Hán, đèn lồng đỏ treo kín đầu phố. Tối đến đèn thắp lên và nhìn xuống biển. Phố này khác khu nhà cao tầng ở Đài Bắc.",
    image_url: photos.jiufen,
    image_alt: "Phố Cửu Phần với đèn lồng đỏ trên lối dốc",
  }),
  block("dai-loan", "beat", 6, {
    kicker: "Chợ đêm",
    title: "Chợ đêm là chỗ ăn của người địa phương",
    body: "Chợ đêm là chỗ người ta ăn và gặp nhau. Một quầy bán trà sữa trân châu, 30 tệ một ly, cạnh sữa đóng gói của Đài Loan. Sĩ Lâm và Nhiêu Hà ở Đài Bắc, Phùng Giáp ở Đài Trung là những chợ đông. Người đứng ăn, nói chuyện, rồi đi tiếp.",
    image_url: photos.market,
    image_alt: "Quầy trà sữa trân châu tại một chợ đêm ở Đài Bắc",
  }),
  block("dai-loan", "beat", 7, {
    kicker: "Dân tộc",
    title: "Nhiều dòng người trên cùng một đảo",
    body: "Chủ nhân sớm của đảo là các dân tộc Nam Đảo. Nhà nước ghi nhận 17 tộc, như Amis, Atayal, Paiwan, Bunun, Truku, Thao và Siraya. Lễ hội mùa màng chung tại Tân Điếm năm 2015: mọi người nắm tay nhảy vòng. Người Mân Nam và người Khách Gia đến sau. Tiếng Phổ thông dùng ở trường và công sở. Ở nhà, nhiều người vẫn nói tiếng Đài, tiếng Khách Gia, hoặc tiếng của tộc mình.",
    image_url: photos.festival,
    image_alt: "Lễ hội mùa màng của các dân tộc bản địa tại Tân Điếm, năm 2015",
  }),
  block("gioi-thieu", "heading", 0, { kicker: site.name, title: "Đồng hành cùng sinh viên đi thực tập" }),
  block("gioi-thieu", "banner", 0, {
    title: "Thực tập sinh tại Singapore và Đài Loan",
    image_url: "/news/cover.png",
    image_alt: "Banner thực tập sinh Singapore và Đài Loan của TH EDUINTERNS",
  }),
  block("gioi-thieu", "beat", 0, {
    kicker: "Công ty",
    title: "Giám đốc Lê Thị Thanh Huyền",
    body: "Công ty TNHH TH EDUINTERNS muốn sinh viên thực tập đúng ngành đang học ở Việt Nam. Mục tiêu là để các bạn biết mình hợp việc nào trước khi ký hợp đồng dài hạn.",
    image_url: photos.meeting,
    image_alt: "Hai người đang trao đổi trước máy tính",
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
  block("du-hoc", "heading", 0, { kicker: "Du học", title: "Tiếng Hoa, cao đẳng nghề hoặc đại học" }),
  block("du-hoc", "card", 0, { title: "Tiếng Hoa trong học và sinh hoạt", image_url: photos.market, image_alt: "Quầy trà sữa trân châu tại chợ đêm Đài Bắc" }),
  block("du-hoc", "card", 1, { title: "Cao đẳng nghề và đại học", image_url: photos.cap, image_alt: "Người đội mũ tốt nghiệp" }),
  block("du-hoc", "card", 2, { title: "Học phí tách tiền nhà", image_url: photos.dorm, image_alt: "Phòng giường tầng" }),
  ...storyBlocks("du-hoc", [...studyOpen, ...studyLevels, ...studyClose]),
  block("thuc-tap", "heading", 0, { kicker: "Thực tập", title: "Thực tập khi còn là sinh viên, khác hợp đồng lao động" }),
  block("thuc-tap", "card", 0, { title: "Nhà hàng và khách sạn", image_url: photos.dining, image_alt: "Phòng ăn nhà hàng đã đặt bàn" }),
  block("thuc-tap", "card", 1, { title: "Chăm sóc người cao tuổi", image_url: photos.care, image_alt: "Người trẻ ngồi trò chuyện với một cụ bà" }),
  block("thuc-tap", "card", 2, { title: "Thư nhận thực tập", image_url: photos.sign, image_alt: "Người cầm bút ký lên tờ giấy" }),
  ...storyBlocks("thuc-tap", [...internOpen, ...internPlacesStory, ...internClose]),
  block("viec-lam", "heading", 0, { kicker: "Lao động", title: "Hợp đồng ghi lương, ca làm, chỗ ở và ngày về" }),
  block("viec-lam", "card", 0, { title: "Đọc hợp đồng trước khi ký", image_url: photos.sign, image_alt: "Người cầm bút ký lên tờ giấy" }),
  block("viec-lam", "card", 1, { title: "Xưởng, điện tử hoặc bếp", image_url: photos.welder, image_alt: "Người đội mũ hàn đang hàn kim loại" }),
  block("viec-lam", "card", 2, { title: "Chăm sóc là việc riêng", image_url: photos.care, image_alt: "Người trẻ ngồi trò chuyện với một cụ bà" }),
  ...storyBlocks("viec-lam", [...workOpen, ...workJobs, ...workClose]),
  block("cam-nang", "heading", 0, { kicker: "Cẩm nang", title: "Thông tin theo từng việc" }),
  block("cam-nang", "banner", 0, { title: "Chợ đêm Đài Bắc", image_url: photos.market, image_alt: "Quầy trà sữa trân châu tại chợ đêm Đài Bắc" }),
  block("cam-nang", "banner", 1, { title: "Ký hồ sơ", image_url: photos.sign, image_alt: "Người cầm bút ký lên tờ giấy" }),
  block("cam-nang", "banner", 2, { title: "Đài Bắc", image_url: photos.skyline, image_alt: "Đài Bắc 101 giữa các tòa nhà" }),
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
