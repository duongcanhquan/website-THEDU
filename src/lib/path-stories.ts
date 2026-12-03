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
};

export type PathCard = {
  title: string;
  text: string;
};

export const studySteps: PathStep[] = [
  {
    id: "study-record",
    kicker: "Học bạ",
    title: "Điểm và tiếng mở cửa",
    text: "Trường xem điểm và tiếng. Chưa đủ tiếng thì học Hoa ngữ, không nhảy ngành.",
    points: ["Bảng điểm và bằng", "Mốc tiếng hiện có", "Ngành khớp môn đã học"],
    image: photos.writing,
    alt: "Bàn tay đang viết trên giấy",
  },
  {
    id: "study-cost",
    kicker: "Chi phí",
    title: "Ba khoản, không gộp một số",
    text: "Học phí theo trường. Nhà ở là khoản riêng. Ăn, đi lại và bảo hiểm là khoản thứ ba.",
    points: ["Học phí theo kỳ", "Ký túc xá hoặc nhà thuê", "Ăn, đi lại, bảo hiểm, sách"],
    image: photos.learner,
    alt: "Sinh viên châu Á đang học trên máy tính",
  },
  {
    id: "study-file",
    kicker: "Hồ sơ",
    title: "Đủ giấy rồi mới bay",
    text: "Thiếu một giấy là trượt kỳ. Vé chỉ chốt khi đã có giấy nhập học và visa.",
    points: ["Đơn, học bạ, hộ chiếu, ảnh", "Hạn mùa thu hoặc mùa xuân", "Bay sau khi trường nhận hồ sơ"],
    image: photos.cap,
    alt: "Cận cảnh mũ tốt nghiệp",
  },
];

export const internSteps: PathStep[] = [
  {
    id: "intern-who",
    kicker: "Đối tượng",
    title: "Thực tập dành cho người đang học",
    text: "Dành cho người còn trong chương trình học. Đã ra trường thì xem lao động.",
    points: ["Còn đi học: theo trường", "Muốn thử việc trước khi ký dài", "Đã ra trường: sang hợp đồng"],
    image: photos.portrait,
    alt: "Chân dung sinh viên châu Á",
  },
  {
    id: "intern-shift",
    kicker: "Ca làm",
    title: "Có ca và người hướng dẫn",
    text: "Có tên công ty, địa chỉ, ca và người hướng dẫn thì mới là một suất.",
    points: ["Tên công ty và thành phố", "Giờ ca và ngày nghỉ", "Việc của tuần đầu"],
    image: photos.circuit,
    alt: "Đôi tay lắp bảng mạch điện tử",
  },
  {
    id: "intern-paper",
    kicker: "Giấy tờ",
    title: "Giấy thực tập khác hợp đồng",
    text: "Thư nhận, xác nhận của trường, bảo hiểm và chỗ ở phải khớp tên. Thiếu một bên là chưa bay.",
    points: ["Thư nhận ghi việc và hạn", "Trường xác nhận nếu còn học", "Bảo hiểm và chỗ ở đúng kỳ"],
    image: photos.laptop,
    alt: "Bàn tay chỉ vào màn hình máy tính",
  },
  {
    id: "intern-after",
    kicker: "Sau kỳ",
    title: "Ở lại thì viết hợp đồng mới",
    text: "Muốn ở lại thì viết hợp đồng mới. Lời hứa trong kỳ không phải gia hạn.",
    points: ["Có nhận xét cuối kỳ", "Hợp đồng viết lương và ngày về", "Không gia hạn bằng tin nhắn"],
    image: photos.hands,
    alt: "Các bàn tay của một nhóm làm việc",
  },
];

export const workSteps: PathStep[] = [
  {
    id: "work-contract",
    kicker: "Hợp đồng",
    title: "Đủ sáu dòng mới ký",
    text: "Lương, ca, bảo hiểm, chỗ ở, thời hạn, ngày về. Thiếu một dòng thì chưa ký.",
    points: ["Lương và phụ cấp", "Ca, tăng ca, ngày nghỉ", "Ai đóng bảo hiểm", "Tiền nhà có trừ lương không", "Hạn hợp đồng và ngày về"],
    image: photos.skyline,
    alt: "Đài Bắc 101 giữa các tòa nhà",
  },
  {
    id: "work-health",
    kicker: "Điều kiện",
    title: "Khám đúng việc đang nộp",
    text: "Đủ sức cho xưởng chưa chắc đủ tiếng cho chăm sóc. Khám đúng danh mục của đơn.",
    points: ["Khám theo đơn, không khám đại", "Tuổi và kinh nghiệm đúng ngành", "Tiếng Hoa nếu việc phải nói chuyện"],
    image: photos.ward,
    alt: "Phòng chăm sóc với đèn mổ",
  },
  {
    id: "work-match",
    kicker: "Khớp hồ sơ",
    title: "Một hồ sơ, một đơn",
    text: "Một hồ sơ cho một đơn. Không khớp thì không ghép sang xưởng khác.",
    points: ["Kinh nghiệm đúng việc", "Hộ chiếu còn hạn cả kỳ", "Giấy khám đúng tên"],
    image: photos.aisle,
    alt: "Người đang tìm sách trong thư viện",
  },
  {
    id: "work-day",
    kicker: "Ngày đi",
    title: "Biết người đón và ngày về",
    text: "Trước khi bay: sân bay, người đón, địa chỉ, số ca trưởng. Trước khi hết hạn: ngày về và cách trả chỗ ở.",
    points: ["Người đón và địa chỉ", "Cách nhận lương", "Mốc về nước"],
    image: photos.bulbs,
    alt: "Dãy kệ sách và đèn treo",
  },
];

export const studyNotes: PathNote[] = [
  {
    kicker: "Vì sao Đài Loan",
    title: "Gần nhà, tiếng Hoa dùng mỗi ngày",
    text: "Bay thẳng. Tiếng Hoa có ở lớp, chợ và tàu điện. Trường nghề gắn với xưởng.",
    points: ["Về nhà gần", "Học tiếng ngay tại chỗ", "Nghề gắn với việc"],
  },
  {
    kicker: "Hệ thống học",
    title: "Khóa tiếng trước, ngành sau",
    text: "Vào trung tâm Hoa ngữ, lấy mốc, rồi chọn bậc. Mỗi năm hai kỳ: thu và xuân.",
    points: ["Hoa ngữ là cửa đầu", "Ba bậc, ba hồ sơ", "Tiếng đo bằng TOCFL hoặc mốc trường"],
  },
  {
    kicker: "Hiệu quả",
    title: "Nghe được giảng, bằng gắn với việc",
    text: "Hết khóa tiếng thì ngồi được buổi giảng. Hết bằng nghề thì đã tập trong xưởng. Tốt nghiệp chưa phải hợp đồng.",
    points: ["Có mốc tiếng", "Bằng nghề khác bằng học thuật", "Học phí, nhà, sinh hoạt tách riêng"],
  },
];

export const studyPrograms: PathCard[] = [
  {
    title: "Khóa Hoa ngữ",
    text: "Cho người chưa đủ tiếng. Học theo tuần, có mốc, rồi mới chọn ngành.",
  },
  {
    title: "Cao đẳng và đại học nghề",
    text: "Cơ khí, điện tử, chăm sóc, dịch vụ. Giờ thực hành là phần chính.",
  },
  {
    title: "Đại học",
    text: "Ngành học dài. Cần học bạ và tiếng vững hơn.",
  },
];

export const studyPlaces: PathCard[] = [
  {
    title: "Đài Bắc",
    text: "Nhiều trường và trung tâm Hoa ngữ. Tàu điện tiện. Tiền nhà cao hơn.",
  },
  {
    title: "Đài Trung",
    text: "Giữa đảo, gần trường và xưởng. Hợp người muốn học rồi làm gần đó.",
  },
  {
    title: "Cao Hùng",
    text: "Cảng phía nam. Có trường, có xưởng, có việc ca.",
  },
];

export const internNotes: PathNote[] = [
  {
    kicker: "Vì sao thực tập",
    title: "Một kỳ ngắn còn sửa được",
    text: "Một kỳ cho biết giờ ca, người hướng dẫn và việc tuần đầu. Kỳ ngắn còn sửa được. Hợp đồng ký nhầm thì không.",
    points: ["Có tên công ty", "Có người hướng dẫn", "Biết mình hợp chỗ nào"],
  },
  {
    kicker: "Cách một kỳ chạy",
    title: "Giấy thực tập khác hợp đồng",
    text: "Doanh nghiệp gửi thư nhận. Trường xác nhận nếu còn đang học. Đã ra trường thì đi cửa lao động.",
    points: ["Thư nhận ghi việc và hạn", "Trường xác nhận", "Bảo hiểm và chỗ ở khớp tên"],
  },
  {
    kicker: "Hiệu quả",
    title: "Cuối kỳ có nhận xét",
    text: "Ở lại thì viết hợp đồng mới: lương, bảo hiểm, ngày về. Tin nhắn không phải gia hạn.",
    points: ["Việc tuần đầu có tên", "Trợ cấp theo ngành, không một mức chung", "Ở lại phải thành hợp đồng"],
  },
];

export const internPrograms: PathCard[] = [
  {
    title: "Nhà hàng và khách sạn",
    text: "Ca phục vụ, bếp hoặc buồng phòng. Fanpage đang nêu Marriott, Palais de Chine, Capella Taipei, InterContinental Taipei và Farglory Hotel ở Hoa Liên.",
  },
  {
    title: "Xưởng và kỹ thuật",
    text: "Ca, đồ bảo hộ, việc theo quy trình. Người hướng dẫn đứng cùng chuyền.",
  },
  {
    title: "Chăm sóc",
    text: "Ca dài hơn. Tiếng Hoa để nói với người được chăm. Sức khỏe hỏi trước.",
  },
];

export const internPlaces: PathCard[] = [
  {
    title: "Theo địa chỉ doanh nghiệp",
    text: "Thành phố trên thư nhận là thành phố của chỗ đứng, không phải thành phố trên ảnh.",
  },
  {
    title: "Đào Viên và vành đai xưởng",
    text: "Nhiều xưởng gần sân bay và khu công nghiệp, không nằm dưới tháp 101.",
  },
  {
    title: "Chỗ ở trong kỳ",
    text: "Ký túc xá, nhà doanh nghiệp, hoặc nhà thuê. Ai trả tiền nhà phải ghi trong thư.",
  },
];

export const workNotes: PathNote[] = [
  {
    kicker: "Vì sao Đài Loan",
    title: "Việc có tên, ca có giờ",
    text: "Xưởng, điện tử, thực phẩm, chăm sóc. Bay thẳng. Lương nằm trên hợp đồng. Hồ sơ không khớp thì không ghép sang xưởng khác.",
    points: ["Việc gọi đúng tên", "Ngày về tính được", "Nhận khi hồ sơ khớp"],
  },
  {
    kicker: "Hợp đồng",
    title: "Đủ sáu dòng mới ký",
    text: "Lương, ca, bảo hiểm, chỗ ở, thời hạn, ngày về. Bảo hiểm phải cho thấy ai đóng. Tiền nhà là một dòng riêng.",
    points: ["Lương trên giấy", "Ai đóng bảo hiểm", "Tiền nhà có trừ lương không"],
  },
  {
    kicker: "Hiệu quả",
    title: "Có người đón, có ngày về",
    text: "Trước giờ bay đã có sân bay, người đón, địa chỉ và số ca trưởng. Lương nhận khớp dòng đã ký.",
    points: ["Người đón và địa chỉ", "Lương khớp hợp đồng", "Ngày về không để tuần cuối"],
  },
];

export const workPrograms: PathCard[] = [
  {
    title: "Cơ khí và xưởng",
    text: "Đứng máy, đồ bảo hộ, ca sáng hoặc ca đêm. Khám đúng danh mục.",
  },
  {
    title: "Điện tử",
    text: "Thao tác nhỏ trong nhà máy. Đọc đúng đơn, không đổi chuyền sau khi nhận.",
  },
  {
    title: "Thực phẩm",
    text: "Ca lạnh hoặc ca nóng, vệ sinh và đồ bảo hộ riêng.",
  },
  {
    title: "Chăm sóc",
    text: "Nói chuyện với người được chăm. Tiếng và sức khỏe là điều kiện. Không phải đơn xưởng đổi tên.",
  },
];

export const workPlaces: PathCard[] = [
  {
    title: "Đào Viên",
    text: "Gần sân bay và khu công nghiệp. Ngày đầu thường bắt đầu ở đây.",
  },
  {
    title: "Đài Trung",
    text: "Xưởng giữa đảo. Tiền nhà và đường đi làm đọc trên đúng đơn.",
  },
  {
    title: "Cao Hùng",
    text: "Cảng phía nam. Ca, chỗ ở và đường ra sân bay đọc trước khi nhận.",
  },
];
