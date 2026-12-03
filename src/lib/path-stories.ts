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
    title: "Học ở Đài Loan vì gần Việt Nam",
    text: "Có chuyến bay thẳng. Bạn sống và học bằng tiếng Hoa. Ba nơi hay chọn là Đài Bắc, Đài Trung và Cao Hùng. Tiền nhà mỗi nơi một mức, Đài Bắc thường cao hơn.",
    points: ["Bay thẳng, về nhà không xa", "Đài Bắc, Đài Trung hoặc Cao Hùng", "Hỏi tiền nhà trước khi chọn trường"],
    image: photos.taipei,
    alt: "Đài Bắc 101 dưới trời hoàng hôn",
  },
  {
    id: "study-market",
    kicker: "Chợ đêm",
    title: "Tiếng Hoa là tiếng bạn gọi món",
    text: "Ngoài giờ học, bạn dùng tiếng này để gọi món, hỏi đường và đi tàu. Nghe được ngoài chợ thì mới theo được bài trên lớp.",
    points: ["Bảng giá và thực đơn bằng tiếng Hoa", "Gọi món là bài nghe nói mỗi tối", "Tiếng trên lớp và tiếng ngoài đường là một"],
    image: photos.market,
    alt: "Quầy trà sữa trân châu tại chợ đêm Đài Bắc, giá ghi bằng tiếng Hoa",
  },
  {
    id: "study-listen",
    kicker: "Khóa tiếng",
    title: "Khóa tiếng Hoa dạy nghe, nói, đọc, viết",
    text: "Khóa này học theo tuần và có bài kiểm tra. Học phí khóa tiếng nộp riêng, không gộp vào học phí ngành. Nghe được giảng viên nói thì mới vào cao đẳng nghề hoặc đại học.",
    points: ["Nghe, nói, đọc, viết", "Có bài kiểm tra", "Học phí khóa tiếng là một khoản riêng"],
    image: photos.learner,
    alt: "Bạn trẻ đeo tai nghe, ngồi học trước máy tính",
  },
];

export const studyLevels: PathStep[] = [
  {
    id: "study-shop",
    kicker: "Cao đẳng nghề",
    title: "Nghề học bằng cách đứng trong xưởng",
    text: "Cao đẳng nghề dành nhiều giờ cho hàn, đứng máy và thực hành hơn là ngồi nghe giảng. Ngắn hơn đại học. Bằng nghề không thay bằng đại học.",
    points: ["Thực hành nhiều hơn lý thuyết", "Cơ khí, điện, bếp hoặc chăm sóc", "Hỏi xưởng nằm ở trường hay ở công ty"],
    image: photos.welder,
    alt: "Người đội mũ hàn, đang hàn kim loại trong xưởng",
  },
  {
    id: "study-board",
    kicker: "Điện tử",
    title: "Ngành điện tử là lắp và kiểm tra bảng mạch",
    text: "Bạn ngồi một chỗ, lắp và kiểm tra từng linh kiện trên bảng mạch. Chỗ thực hành có thể ở trường hoặc ở công ty nhận học viên.",
    points: ["Làm trên bảng mạch, không chỉ trên sách", "Một vị trí, một thao tác", "Hỏi địa chỉ xưởng thực hành"],
    image: photos.circuit,
    alt: "Bàn tay sửa bảng mạch điện tử",
  },
  {
    id: "study-cap",
    kicker: "Đại học",
    title: "Có mũ tốt nghiệp chưa có việc làm",
    text: "Đại học dài hơn cao đẳng nghề, cần học bạ khá và tiếng Hoa vững hơn. Nhận bằng là xong việc học. Muốn đi làm thì phải có hợp đồng riêng.",
    points: ["Cần học bạ và tiếng Hoa", "Dài hơn khóa nghề", "Bằng tốt nghiệp không phải hợp đồng"],
    image: photos.cap,
    alt: "Người đội mũ tốt nghiệp, phía sau là bạn cùng khóa",
  },
];

export const studyClose: PathStep[] = [
  {
    id: "study-rent",
    kicker: "Tiền nhà",
    title: "Tiền nhà không nằm trong học phí",
    text: "Bạn có thể ở ký túc xá, phòng chung hoặc nhà thuê. Học phí theo kỳ của trường. Ăn, tàu xe, bảo hiểm và sách là khoản sinh hoạt. Ba khoản này viết trên ba giấy.",
    points: ["Học phí theo từng kỳ", "Tiền nhà: ký túc xá, phòng chung hoặc nhà thuê", "Ăn uống, đi lại, bảo hiểm, sách"],
    image: photos.dorm,
    alt: "Phòng giường tầng, chăn gối xếp trên đệm",
  },
  {
    id: "study-file",
    kicker: "Hồ sơ",
    title: "Ký và mua vé khi trường đã nhận hồ sơ",
    text: "Hồ sơ gồm đơn, học bạ, hộ chiếu và ảnh. Thiếu một giấy có thể trượt kỳ mùa thu hoặc kỳ mùa xuân. Chỉ mua vé khi đã có giấy nhập học và visa.",
    points: ["Đơn, học bạ, hộ chiếu, ảnh", "Kỳ mùa thu hoặc mùa xuân", "Bay sau giấy nhập học và visa"],
    image: photos.sign,
    alt: "Người cầm bút ký lên tờ giấy",
  },
  {
    id: "study-city",
    kicker: "Nơi học",
    title: "Chọn thành phố rồi hãy hỏi tiền nhà",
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
    title: "Thực tập dành cho người chưa tốt nghiệp",
    text: "Còn đi học thì cần giấy xác nhận của trường. Đã nhận bằng rồi thì xem trang lao động, vì lúc đó là hợp đồng làm việc, không còn là giấy thực tập.",
    points: ["Còn đi học thì có giấy của trường", "Thư của công ty ghi việc và thời hạn", "Đã ra trường thì chuyển sang hợp đồng"],
    image: photos.learner,
    alt: "Bạn trẻ đeo tai nghe, ngồi học trước máy tính",
  },
  {
    id: "intern-letter",
    kicker: "Thư nhận",
    title: "Giấy thực tập không phải hợp đồng lao động",
    text: "Trên thư nhận phải có tên công ty, việc bạn làm, giờ làm, người hướng dẫn và thời hạn. Bảo hiểm và chỗ ở ghi đúng tên bạn. Thiếu một dòng thì chưa đi.",
    points: ["Tên công ty và việc được giao", "Giờ làm và người hướng dẫn", "Bảo hiểm, chỗ ở, thời hạn"],
    image: photos.sign,
    alt: "Người cầm bút ký lên tờ giấy",
  },
  {
    id: "intern-dining",
    kicker: "Nhà hàng",
    title: "Phục vụ bàn hoặc phụ bếp trong nhà hàng",
    text: "Việc tuần đầu có thể là bưng món, dọn bàn hoặc phụ bếp. Thư nhận ghi một tên khách sạn: Marriott, Palais de Chine, Capella Taipei, InterContinental Taipei, hoặc Farglory Hotel ở Hoa Liên.",
    points: ["Bưng món, dọn bàn hoặc phụ bếp", "Ca và người hướng dẫn ghi trong thư", "Tên khách sạn phải đúng thư nhận"],
    image: photos.dining,
    alt: "Phòng ăn nhà hàng, bàn đã đặt đĩa và ly",
  },
];

export const internPlacesStory: PathStep[] = [
  {
    id: "intern-room",
    kicker: "Buồng phòng",
    title: "Dọn phòng là trải giường và thay khăn",
    text: "Bạn thay ga, kiểm tra phòng trước giờ khách vào. Ca làm và tên người đứng cùng ca phải có trong thư nhận.",
    points: ["Thay ga, xếp khăn, kiểm tra phòng", "Làm theo ca đã ghi", "Có người hướng dẫn cùng ca"],
    image: photos.room,
    alt: "Phòng khách sạn, giường đã trải và khăn xếp trên giường",
  },
  {
    id: "intern-weld",
    kicker: "Xưởng",
    title: "Xưởng thì đội mũ hàn và làm theo ca",
    text: "Bạn mặc đồ bảo hộ, làm ca sáng hoặc ca đêm. Thư nhận ghi tên xưởng, giờ ca và người hướng dẫn. Ca không đổi bằng lời nói.",
    points: ["Mũ hàn, găng, đồ bảo hộ", "Ca sáng hoặc ca đêm ghi trên thư", "Tên xưởng đúng với thư nhận"],
    image: photos.welder,
    alt: "Người đội mũ hàn, đang hàn kim loại trong xưởng",
  },
  {
    id: "intern-care",
    kicker: "Người già",
    title: "Chăm người già là nói chuyện và ở cạnh",
    text: "Việc này là trò chuyện, đỡ đi, nhắc giờ ăn. Bạn phải nghe được tiếng Hoa. Khám sức khỏe trước khi nhận. Đây không phải việc đứng máy hàn.",
    points: ["Nói chuyện, đỡ đi, nhắc sinh hoạt", "Nghe được chỉ dẫn bằng tiếng Hoa", "Khám sức khỏe trước khi nhận"],
    image: photos.care,
    alt: "Người trẻ ngồi trò chuyện và nắm tay một cụ bà",
  },
];

export const internClose: PathStep[] = [
  {
    id: "intern-address",
    kicker: "Địa chỉ",
    title: "Đọc số nhà và quận trên thư nhận",
    text: "Nhiều xưởng nằm ở Đào Viên và khu công nghiệp, không nằm dưới Đài Bắc 101. Thư nhận phải có tên đường, quận và đường từ chỗ ở đến cổng.",
    points: ["Đọc số nhà và quận", "Đào Viên không phải trung tâm Đài Bắc", "Hỏi đường từ phòng ở đến cổng"],
    image: photos.sign,
    alt: "Người cầm bút ký lên tờ giấy",
  },
  {
    id: "intern-bed",
    kicker: "Chỗ ở",
    title: "Giấy phải ghi ai trả tiền phòng",
    text: "Bạn có thể ở ký túc xá, nhà công ty hoặc nhà thuê. Nếu tiền phòng trừ vào trợ cấp, số đó phải có trong thư. Trợ cấp khác nhau theo ngành, không có một mức cho mọi người.",
    points: ["Ký túc xá, nhà công ty hoặc nhà thuê", "Tiền phòng là một dòng riêng", "Trợ cấp theo ngành"],
    image: photos.dorm,
    alt: "Phòng giường tầng, chăn gối xếp trên đệm",
  },
  {
    id: "intern-after",
    kicker: "Hết kỳ",
    title: "Hết kỳ thực tập chưa phải được nhận vào làm",
    text: "Hết kỳ thì có nhận xét của người hướng dẫn. Muốn ở lại làm thì ký hợp đồng mới, có lương, bảo hiểm và ngày về. Tin nhắn không phải gia hạn.",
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
    title: "Đi làm khi hợp đồng đã có tên việc và ngày về",
    text: "Việc thường gặp là xưởng, điện tử, bếp và chăm người già. Lương nằm trong hợp đồng. Hồ sơ không đúng việc thì không tự chuyển chỗ.",
    points: ["Có tên việc trên hợp đồng", "Có ngày về nước", "Một hồ sơ cho một việc"],
    image: photos.skyline,
    alt: "Đài Bắc 101 giữa các tòa nhà",
  },
  {
    id: "work-sign",
    kicker: "Hợp đồng",
    title: "Ký sau khi giấy đã ghi lương, ca, bảo hiểm và ngày về",
    text: "Trước khi ký, đọc sáu chỗ: lương, giờ làm, ai đóng bảo hiểm, chỗ ở, thời hạn và ngày về nước. Tiền nhà viết riêng, không trộn vào lương.",
    points: ["Lương, giờ làm, bảo hiểm", "Chỗ ở, thời hạn, ngày về", "Một người ký một bộ, đúng một việc"],
    image: photos.sign,
    alt: "Người cầm bút ký lên tờ giấy",
  },
  {
    id: "work-room",
    kicker: "Chỗ ở",
    title: "Hỏi phòng ở trước khi nhận lương trên giấy",
    text: "Hợp đồng nói bạn ở phòng công ty, phòng chung hay nhà thuê, và tiền phòng có bị trừ vào lương không. Biết địa chỉ phòng trước ngày bay.",
    points: ["Phòng công ty, phòng chung hoặc nhà thuê", "Tiền phòng là một dòng riêng", "Có địa chỉ trước khi bay"],
    image: photos.dorm,
    alt: "Phòng giường tầng, chăn gối xếp trên đệm",
  },
];

export const workJobs: PathStep[] = [
  {
    id: "work-weld",
    kicker: "Xưởng cơ khí",
    title: "Xưởng cơ khí: mũ hàn, ca sáng hoặc ca đêm",
    text: "Hợp đồng ghi tên xưởng, ca và lương trước khi bạn ký. Đồ bảo hộ theo xưởng đó.",
    points: ["Ca ghi trên hợp đồng", "Mũ hàn và đồ bảo hộ", "Tên xưởng đúng giấy đã ký"],
    image: photos.welder,
    alt: "Người đội mũ hàn, đang hàn kim loại trong xưởng",
  },
  {
    id: "work-board",
    kicker: "Điện tử",
    title: "Điện tử: ngồi một chỗ, lắp đúng bảng mạch",
    text: "Bạn làm đúng vị trí đã nhận, không tự sang chuyền khác. Ca và lương vẫn nằm trên hợp đồng.",
    points: ["Một vị trí đã ghi trong hợp đồng", "Lắp hoặc kiểm tra bảng mạch", "Không tự đổi chuyền"],
    image: photos.circuit,
    alt: "Bàn tay sửa bảng mạch điện tử",
  },
  {
    id: "work-kitchen",
    kicker: "Bếp",
    title: "Việc bếp là sơ chế và nấu, có tạp dề",
    text: "Bạn giữ vệ sinh, mặc tạp dề. Ca bếp và giấy khám khác ca đứng máy hàn. Hỏi ca trước khi nhận.",
    points: ["Sơ chế, nấu, giữ vệ sinh", "Ca có thể khác ca xưởng", "Giấy khám đúng việc bếp"],
    image: photos.kitchen,
    alt: "Người đứng bếp, đang thái rau trên thớt",
  },
  {
    id: "work-care",
    kicker: "Người già",
    title: "Chăm người già là nói chuyện, không phải đứng máy",
    text: "Bạn trò chuyện, đỡ đi, nhắc sinh hoạt. Cần nghe và nói tiếng Hoa, khám sức khỏe đúng việc này. Hồ sơ đang nộp cho xưởng thì không nhận việc chăm sóc.",
    points: ["Nói chuyện, đỡ đi, nhắc ăn uống", "Cần tiếng Hoa", "Một bộ hồ sơ riêng, không dùng hồ sơ xưởng"],
    image: photos.care,
    alt: "Người trẻ ngồi trò chuyện và nắm tay một cụ bà",
  },
];

export const workClose: PathStep[] = [
  {
    id: "work-fly",
    kicker: "Ngày bay",
    title: "Trước giờ bay, biết ai đón và phòng nằm ở đâu",
    text: "Bạn cần tên người đón, địa chỉ phòng và số của người phụ trách ca. Lương nhận đúng như trang đã ký.",
    points: ["Tên người đón", "Địa chỉ phòng ở", "Số người phụ trách ca"],
    image: photos.taipei,
    alt: "Đài Bắc 101 dưới trời hoàng hôn",
  },
  {
    id: "work-return",
    kicker: "Ngày về",
    title: "Trả phòng và về nước đúng ngày trong hợp đồng",
    text: "Hợp đồng ghi ngày về và cách trả chìa khóa. Không đợi đến tuần cuối mới hỏi.",
    points: ["Ngày về có trên hợp đồng", "Biết cách trả phòng", "Không chờ nói miệng phút chót"],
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
