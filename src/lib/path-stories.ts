import { photos } from "@/components/public/photos";

export type PathStep = {
  id: string;
  kicker: string;
  title: string;
  text: string;
  points: string[];
  image: string;
  alt: string;
};

export type PathNote = {
  kicker: string;
  title: string;
  text: string;
  points: string[];
  image: string;
  alt: string;
};

export type PathCard = {
  title: string;
  text: string;
  image: string;
  alt: string;
};

export const studyOpen: PathStep[] = [
  {
    id: "study-taipei",
    kicker: "Đài Bắc",
    title: "Bay thẳng, học bằng tiếng Hoa",
    text: "Đài Loan có chuyến bay thẳng từ Việt Nam. Sinh viên sống và học bằng tiếng Hoa tại Đài Bắc, Đài Trung hoặc Cao Hùng. Tiền nhà mỗi thành phố một mức, Đài Bắc thường cao hơn.",
    points: ["Có chuyến bay thẳng", "Đài Bắc, Đài Trung hoặc Cao Hùng", "Hỏi tiền nhà trước khi chọn trường"],
    image: photos.taipei,
    alt: "Đài Bắc 101 dưới trời hoàng hôn",
  },
  {
    id: "study-market",
    kicker: "Chợ đêm",
    title: "Tiếng Hoa dùng cả ngoài lớp",
    text: "Ngoài giờ học, tiếng Hoa dùng để gọi món, hỏi đường và đi tàu. Nghe được ngoài chợ thì mới theo được bài giảng trên lớp.",
    points: ["Thực đơn và bảng giá bằng tiếng Hoa", "Gọi món là cách luyện nghe nói", "Tiếng trên lớp và ngoài đường là một"],
    image: photos.market,
    alt: "Quầy trà sữa trân châu tại chợ đêm Đài Bắc, giá ghi bằng tiếng Hoa",
  },
  {
    id: "study-listen",
    kicker: "Khóa tiếng",
    title: "Khóa tiếng có bài kiểm tra",
    text: "Khóa tiếng Hoa học theo tuần, gồm nghe, nói, đọc, viết và có bài kiểm tra. Học phí khóa tiếng nộp riêng, không gộp vào học phí ngành. Vào cao đẳng nghề hoặc đại học khi nghe được giảng viên nói.",
    points: ["Nghe, nói, đọc, viết", "Có bài kiểm tra theo tuần", "Học phí khóa tiếng là khoản riêng"],
    image: photos.learner,
    alt: "Bạn trẻ đeo tai nghe, ngồi học trước máy tính",
  },
];

export const studyLevels: PathStep[] = [
  {
    id: "study-shop",
    kicker: "Cao đẳng nghề",
    title: "Cao đẳng nghề học bằng thực hành",
    text: "Cao đẳng nghề dành nhiều giờ cho hàn, đứng máy và thực hành hơn là nghe giảng. Thời gian học ngắn hơn đại học. Bằng nghề không thay bằng đại học.",
    points: ["Thực hành nhiều hơn lý thuyết", "Cơ khí, điện, bếp hoặc chăm sóc", "Hỏi xưởng nằm ở trường hay ở công ty"],
    image: photos.welder,
    alt: "Người đội mũ hàn, đang hàn kim loại trong xưởng",
  },
  {
    id: "study-board",
    kicker: "Điện tử",
    title: "Điện tử lắp trên bảng mạch",
    text: "Học viên ngồi một chỗ, lắp và kiểm tra từng linh kiện trên bảng mạch. Chỗ thực hành có thể ở trường hoặc ở công ty nhận học viên.",
    points: ["Làm trên bảng mạch, không chỉ trên sách", "Một vị trí, một thao tác", "Hỏi địa chỉ xưởng thực hành"],
    image: photos.circuit,
    alt: "Bàn tay sửa bảng mạch điện tử",
  },
  {
    id: "study-cap",
    kicker: "Đại học",
    title: "Bằng đại học khác hợp đồng",
    text: "Đại học dài hơn cao đẳng nghề, cần học bạ khá và tiếng Hoa vững hơn. Nhận bằng là hoàn thành việc học. Muốn đi làm phải có hợp đồng riêng.",
    points: ["Cần học bạ và tiếng Hoa", "Thời gian học dài hơn khóa nghề", "Bằng tốt nghiệp không thay hợp đồng"],
    image: photos.cap,
    alt: "Người đội mũ tốt nghiệp, phía sau là bạn cùng khóa",
  },
];

export const studyClose: PathStep[] = [
  {
    id: "study-rent",
    kicker: "Tiền nhà",
    title: "Học phí, nhà ở và sinh hoạt",
    text: "Chỗ ở có thể là ký túc xá, phòng chung hoặc nhà thuê. Học phí đóng theo kỳ của trường. Ăn uống, tàu xe, bảo hiểm và sách thuộc khoản sinh hoạt. Ba khoản này ghi trên ba giấy khác nhau.",
    points: ["Học phí theo từng kỳ", "Tiền nhà: ký túc xá, phòng chung hoặc nhà thuê", "Ăn uống, đi lại, bảo hiểm, sách"],
    image: photos.dorm,
    alt: "Phòng giường tầng, chăn gối xếp trên đệm",
  },
  {
    id: "study-file",
    kicker: "Hồ sơ",
    title: "Bay sau giấy nhập học và visa",
    text: "Hồ sơ gồm đơn, học bạ, hộ chiếu và ảnh. Thiếu một giấy có thể lỡ kỳ mùa thu hoặc kỳ mùa xuân. Chỉ mua vé khi đã có giấy nhập học và visa.",
    points: ["Đơn, học bạ, hộ chiếu, ảnh", "Kỳ mùa thu hoặc mùa xuân", "Bay sau giấy nhập học và visa"],
    image: photos.sign,
    alt: "Người cầm bút ký lên tờ giấy",
  },
  {
    id: "study-city",
    kicker: "Nơi học",
    title: "Tiền nhà theo từng thành phố",
    text: "Đài Bắc có nhiều trung tâm tiếng Hoa, tiền nhà cao hơn. Đài Trung nằm giữa đảo, gần cả trường lẫn xưởng. Cao Hùng là thành phố cảng phía nam. Mỗi thành phố một mức tiền nhà.",
    points: ["Đài Bắc: nhiều chỗ học tiếng", "Đài Trung: gần trường và xưởng", "Cao Hùng: cảng và xưởng phía nam"],
    image: photos.skyline,
    alt: "Đài Bắc 101 giữa các tòa nhà",
  },
];

export const studyStory = [...studyOpen, ...studyLevels, ...studyClose];

export const internOpen: PathStep[] = [
  {
    id: "intern-student",
    kicker: "Đang đi học",
    title: "Dành cho sinh viên chưa tốt nghiệp",
    text: "Người còn đi học cần giấy xác nhận của trường. Người đã nhận bằng xem mục lao động, vì lúc đó là hợp đồng làm việc, không còn là giấy thực tập.",
    points: ["Còn đi học thì có giấy của trường", "Thư của công ty ghi việc và thời hạn", "Đã ra trường thì chuyển sang hợp đồng"],
    image: photos.learner,
    alt: "Bạn trẻ đeo tai nghe, ngồi học trước máy tính",
  },
  {
    id: "intern-letter",
    kicker: "Thư nhận",
    title: "Thư nhận khác hợp đồng lao động",
    text: "Thư nhận phải có tên công ty, việc được giao, giờ làm, người hướng dẫn và thời hạn. Bảo hiểm và chỗ ở ghi đúng tên người đi. Thiếu một mục thì chưa xuất cảnh.",
    points: ["Tên công ty và việc được giao", "Giờ làm và người hướng dẫn", "Bảo hiểm, chỗ ở, thời hạn"],
    image: photos.sign,
    alt: "Người cầm bút ký lên tờ giấy",
  },
  {
    id: "intern-dining",
    kicker: "Nhà hàng",
    title: "Nhà hàng: bàn, bếp hoặc buồng",
    text: "Những tuần đầu thường là bưng món, dọn bàn hoặc phụ bếp. Thư nhận ghi một tên khách sạn: Marriott, Palais de Chine, Capella Taipei, InterContinental Taipei, hoặc Farglory Hotel ở Hoa Liên.",
    points: ["Bưng món, dọn bàn hoặc phụ bếp", "Ca và người hướng dẫn ghi trong thư", "Tên khách sạn phải đúng thư nhận"],
    image: photos.dining,
    alt: "Phòng ăn nhà hàng, bàn đã đặt đĩa và ly",
  },
];

export const internPlacesStory: PathStep[] = [
  {
    id: "intern-room",
    kicker: "Buồng phòng",
    title: "Buồng phòng thay ga, kiểm tra phòng",
    text: "Việc gồm thay ga, xếp khăn và kiểm tra phòng trước giờ khách vào. Ca làm và tên người cùng ca phải có trong thư nhận.",
    points: ["Thay ga, xếp khăn, kiểm tra phòng", "Làm theo ca đã ghi", "Có người hướng dẫn cùng ca"],
    image: photos.room,
    alt: "Phòng khách sạn, giường đã trải và khăn xếp trên giường",
  },
  {
    id: "intern-weld",
    kicker: "Xưởng",
    title: "Xưởng làm theo ca, có bảo hộ",
    text: "Người thực tập mặc đồ bảo hộ và làm ca sáng hoặc ca đêm. Thư nhận ghi tên xưởng, giờ ca và người hướng dẫn. Ca làm không đổi bằng lời nói.",
    points: ["Mũ hàn, găng, đồ bảo hộ", "Ca sáng hoặc ca đêm ghi trên thư", "Tên xưởng đúng với thư nhận"],
    image: photos.welder,
    alt: "Người đội mũ hàn, đang hàn kim loại trong xưởng",
  },
  {
    id: "intern-care",
    kicker: "Người già",
    title: "Chăm sóc người cao tuổi",
    text: "Việc gồm trò chuyện, đỡ đi và nhắc giờ ăn. Người thực tập phải nghe được tiếng Hoa và khám sức khỏe trước khi nhận. Đây không phải việc đứng máy trong xưởng.",
    points: ["Trò chuyện, đỡ đi, nhắc sinh hoạt", "Nghe được chỉ dẫn bằng tiếng Hoa", "Khám sức khỏe trước khi nhận"],
    image: photos.care,
    alt: "Người trẻ ngồi trò chuyện và nắm tay một cụ bà",
  },
];

export const internClose: PathStep[] = [
  {
    id: "intern-address",
    kicker: "Địa chỉ",
    title: "Địa chỉ ghi trên thư nhận",
    text: "Nhiều xưởng nằm ở Đào Viên và các khu công nghiệp, không nằm dưới Đài Bắc 101. Thư nhận phải có tên đường, quận và đường đi từ chỗ ở đến cổng.",
    points: ["Đọc số nhà và quận", "Đào Viên không phải trung tâm Đài Bắc", "Hỏi đường từ phòng ở đến cổng"],
    image: photos.sign,
    alt: "Người cầm bút ký lên tờ giấy",
  },
  {
    id: "intern-bed",
    kicker: "Chỗ ở",
    title: "Tiền phòng ghi riêng trong thư",
    text: "Chỗ ở có thể là ký túc xá, nhà công ty hoặc nhà thuê. Nếu tiền phòng trừ vào trợ cấp, số đó phải có trong thư. Trợ cấp khác nhau theo ngành, không có một mức cho mọi người.",
    points: ["Ký túc xá, nhà công ty hoặc nhà thuê", "Tiền phòng là một dòng riêng", "Trợ cấp theo ngành"],
    image: photos.dorm,
    alt: "Phòng giường tầng, chăn gối xếp trên đệm",
  },
  {
    id: "intern-after",
    kicker: "Hết kỳ",
    title: "Ở lại phải ký hợp đồng mới",
    text: "Cuối kỳ có nhận xét của người hướng dẫn. Muốn ở lại làm thì ký hợp đồng mới, có lương, bảo hiểm và ngày về. Tin nhắn không phải giấy gia hạn.",
    points: ["Có nhận xét cuối kỳ", "Hợp đồng mới ghi lương và ngày về", "Không gia hạn bằng tin nhắn"],
    image: photos.cap,
    alt: "Người đội mũ tốt nghiệp, phía sau là bạn cùng khóa",
  },
];

export const internStory = [...internOpen, ...internPlacesStory, ...internClose];

export const workOpen: PathStep[] = [
  {
    id: "work-city",
    kicker: "Đài Loan",
    title: "Một việc, một hợp đồng",
    text: "Các nhóm việc thường gặp là xưởng, điện tử, bếp và chăm sóc người cao tuổi. Lương nằm trong hợp đồng. Hồ sơ không đúng việc thì không tự chuyển chỗ.",
    points: ["Có tên việc trên hợp đồng", "Có ngày về nước", "Một hồ sơ cho một việc"],
    image: photos.skyline,
    alt: "Đài Bắc 101 giữa các tòa nhà",
  },
  {
    id: "work-sign",
    kicker: "Hợp đồng",
    title: "Đọc đủ điều khoản trước khi ký",
    text: "Trước khi ký, đọc đủ sáu mục: lương, giờ làm, người đóng bảo hiểm, chỗ ở, thời hạn và ngày về nước. Tiền nhà viết riêng, không cộng vào lương.",
    points: ["Lương, giờ làm, bảo hiểm", "Chỗ ở, thời hạn, ngày về", "Một người ký một bộ, đúng một việc"],
    image: photos.sign,
    alt: "Người cầm bút ký lên tờ giấy",
  },
  {
    id: "work-room",
    kicker: "Chỗ ở",
    title: "Hợp đồng ghi phòng và tiền phòng",
    text: "Hợp đồng nêu rõ ở phòng công ty, phòng chung hay nhà thuê, và tiền phòng có bị trừ vào lương hay không. Địa chỉ phòng phải có trước ngày bay.",
    points: ["Phòng công ty, phòng chung hoặc nhà thuê", "Tiền phòng là một dòng riêng", "Có địa chỉ trước khi bay"],
    image: photos.dorm,
    alt: "Phòng giường tầng, chăn gối xếp trên đệm",
  },
];

export const workJobs: PathStep[] = [
  {
    id: "work-weld",
    kicker: "Xưởng cơ khí",
    title: "Xưởng cơ khí ghi ca và lương",
    text: "Hợp đồng ghi tên xưởng, ca và lương trước khi bạn ký. Đồ bảo hộ theo xưởng đó.",
    points: ["Ca ghi trên hợp đồng", "Mũ hàn và đồ bảo hộ", "Tên xưởng đúng giấy đã ký"],
    image: photos.welder,
    alt: "Người đội mũ hàn, đang hàn kim loại trong xưởng",
  },
  {
    id: "work-board",
    kicker: "Điện tử",
    title: "Điện tử đúng vị trí đã nhận",
    text: "Người lao động làm đúng vị trí đã nhận, không tự chuyển sang chuyền khác. Ca và lương vẫn nằm trên hợp đồng.",
    points: ["Một vị trí đã ghi trong hợp đồng", "Lắp hoặc kiểm tra bảng mạch", "Không tự đổi chuyền"],
    image: photos.circuit,
    alt: "Bàn tay sửa bảng mạch điện tử",
  },
  {
    id: "work-kitchen",
    kicker: "Bếp",
    title: "Bếp có ca và giấy khám riêng",
    text: "Việc gồm sơ chế, nấu và giữ vệ sinh. Ca bếp và giấy khám sức khỏe khác với ca đứng máy hàn. Cần xác nhận ca trước khi nhận.",
    points: ["Sơ chế, nấu, giữ vệ sinh", "Ca có thể khác ca xưởng", "Giấy khám đúng việc bếp"],
    image: photos.kitchen,
    alt: "Người đứng bếp, đang thái rau trên thớt",
  },
  {
    id: "work-care",
    kicker: "Người già",
    title: "Chăm sóc là hợp đồng riêng",
    text: "Việc gồm trò chuyện, đỡ đi và nhắc sinh hoạt. Cần nghe và nói tiếng Hoa, khám sức khỏe đúng việc này. Hồ sơ đang nộp cho xưởng không dùng để nhận việc chăm sóc.",
    points: ["Trò chuyện, đỡ đi, nhắc ăn uống", "Cần tiếng Hoa", "Một bộ hồ sơ riêng, không dùng hồ sơ xưởng"],
    image: photos.care,
    alt: "Người trẻ ngồi trò chuyện và nắm tay một cụ bà",
  },
];

export const workClose: PathStep[] = [
  {
    id: "work-fly",
    kicker: "Ngày bay",
    title: "Có người đón và địa chỉ phòng",
    text: "Trước ngày bay cần tên người đón, địa chỉ phòng và số của người phụ trách ca. Lương nhận đúng như trang hợp đồng đã ký.",
    points: ["Tên người đón", "Địa chỉ phòng ở", "Số người phụ trách ca"],
    image: photos.taipei,
    alt: "Đài Bắc 101 dưới trời hoàng hôn",
  },
  {
    id: "work-return",
    kicker: "Ngày về",
    title: "Về nước đúng ngày đã ký",
    text: "Hợp đồng ghi ngày về và cách trả phòng. Không đợi đến tuần cuối mới hỏi.",
    points: ["Ngày về có trên hợp đồng", "Biết cách trả phòng", "Không chờ thỏa thuận miệng phút chót"],
    image: photos.room,
    alt: "Phòng khách sạn, giường đã trải và khăn xếp trên giường",
  },
];

export const workStory = [...workOpen, ...workJobs, ...workClose];

export function stepsFromBlocks(
  blocks: { id: string; kicker: string; title: string; body: string; image_url: string; image_alt: string }[],
): PathStep[] {
  return blocks.flatMap((block) => {
    if (!block.image_url) return [];
    const lines = block.body.split("\n").map((line) => line.trim()).filter(Boolean);
    const points = lines.filter((line) => line.startsWith("- ")).map((line) => line.slice(2));
    const text = lines.filter((line) => !line.startsWith("- ")).join(" ");
    return [{
      id: block.id,
      kicker: block.kicker || block.title,
      title: block.title,
      text,
      points,
      image: block.image_url,
      alt: block.image_alt || block.title,
    }];
  });
}

export function openingLine(text: string): string {
  const sentence = text.split(/(?<=\.)\s/)[0] ?? text;
  return sentence.length > 120 ? `${sentence.slice(0, 117)}…` : sentence;
}

export function chaptersOf(steps: PathStep[], size = 3): PathStep[][] {
  const groups: PathStep[][] = [];
  for (let index = 0; index < steps.length; index += size) groups.push(steps.slice(index, index + size));
  return groups;
}
