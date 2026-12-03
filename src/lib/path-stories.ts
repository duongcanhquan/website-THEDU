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
    title: "Trường xét học bạ và tiếng Hoa",
    text: "Trường xem điểm và khả năng nghe giảng. Tiếng chưa đủ thì học khóa Hoa ngữ trước, chưa vào ngành.",
    points: ["Bảng điểm và bằng tốt nghiệp", "Trình độ tiếng Hoa hiện có", "Ngành gần với môn đã học"],
    image: photos.writing,
    alt: "Bàn tay đang viết trên giấy",
  },
  {
    id: "study-cost",
    kicker: "Chi phí",
    title: "Học phí, tiền nhà và tiền sinh hoạt tính riêng",
    text: "Đừng gộp thành một số. Học phí theo trường. Tiền nhà là khoản khác. Ăn, đi lại, bảo hiểm và sách là khoản thứ ba.",
    points: ["Học phí theo từng kỳ", "Ký túc xá hoặc nhà thuê", "Ăn uống, đi lại, bảo hiểm, sách"],
    image: photos.learner,
    alt: "Sinh viên châu Á đang học trên máy tính",
  },
  {
    id: "study-file",
    kicker: "Hồ sơ",
    title: "Đủ hồ sơ rồi mới mua vé",
    text: "Thiếu một giấy là có thể trượt kỳ nhập học. Chỉ mua vé khi đã có giấy nhập học và visa.",
    points: ["Đơn, học bạ, hộ chiếu, ảnh", "Kỳ mùa thu hoặc mùa xuân", "Bay sau khi trường nhận hồ sơ"],
    image: photos.cap,
    alt: "Cận cảnh mũ tốt nghiệp",
  },
];

export const internSteps: PathStep[] = [
  {
    id: "intern-who",
    kicker: "Đối tượng",
    title: "Thực tập dành cho người đang học",
    text: "Dành cho sinh viên còn đang đi học. Bạn đã ra trường thì xem mục lao động, vì đó là hợp đồng làm việc.",
    points: ["Còn đi học thì làm theo trường", "Muốn thử việc trước khi ký dài hạn", "Đã ra trường thì chuyển sang hợp đồng"],
    image: photos.portrait,
    alt: "Chân dung sinh viên châu Á",
  },
  {
    id: "intern-shift",
    kicker: "Ca làm",
    title: "Phải có ca làm và người hướng dẫn",
    text: "Một chỗ thực tập chỉ tính khi đã có tên công ty, địa chỉ, giờ làm và người hướng dẫn.",
    points: ["Tên công ty và thành phố", "Giờ làm và ngày nghỉ", "Việc được giao trong tuần đầu"],
    image: photos.circuit,
    alt: "Đôi tay lắp bảng mạch điện tử",
  },
  {
    id: "intern-paper",
    kicker: "Giấy tờ",
    title: "Giấy thực tập không phải hợp đồng lao động",
    text: "Thư nhận của công ty, giấy của trường, bảo hiểm và chỗ ở phải ghi đúng tên bạn. Thiếu một trong các giấy đó thì chưa đi.",
    points: ["Thư nhận ghi việc và thời hạn", "Trường xác nhận nếu bạn còn học", "Bảo hiểm và chỗ ở đúng kỳ thực tập"],
    image: photos.laptop,
    alt: "Bàn tay chỉ vào màn hình máy tính",
  },
  {
    id: "intern-after",
    kicker: "Sau kỳ",
    title: "Muốn ở lại thì phải có hợp đồng mới",
    text: "Lời hứa trong kỳ thực tập không phải gia hạn. Muốn ở lại làm, cần hợp đồng mới ghi lương và ngày về.",
    points: ["Có nhận xét cuối kỳ", "Hợp đồng ghi lương và ngày về nước", "Không gia hạn bằng tin nhắn"],
    image: photos.hands,
    alt: "Các bàn tay của một nhóm làm việc",
  },
];

export const workSteps: PathStep[] = [
  {
    id: "work-contract",
    kicker: "Hợp đồng",
    title: "Đọc đủ các mục trong hợp đồng rồi mới ký",
    text: "Trước khi ký, hợp đồng phải ghi lương, giờ làm, bảo hiểm, chỗ ở, thời hạn và ngày về nước. Thiếu mục nào thì chưa ký.",
    points: ["Lương và phụ cấp", "Giờ làm, tăng ca, ngày nghỉ", "Ai đóng bảo hiểm", "Tiền nhà có bị trừ vào lương không", "Thời hạn hợp đồng và ngày về"],
    image: photos.skyline,
    alt: "Đài Bắc 101 giữa các tòa nhà",
  },
  {
    id: "work-health",
    kicker: "Điều kiện",
    title: "Khám sức khỏe đúng công việc đang nộp",
    text: "Khỏe để đứng máy chưa chắc đủ điều kiện để chăm sóc người bệnh. Khám theo đúng yêu cầu của việc đang nộp.",
    points: ["Khám theo đơn, không khám chung chung", "Tuổi và kinh nghiệm đúng ngành", "Cần tiếng Hoa nếu việc phải nói chuyện"],
    image: photos.ward,
    alt: "Phòng chăm sóc với đèn mổ",
  },
  {
    id: "work-match",
    kicker: "Hồ sơ",
    title: "Một bộ hồ sơ cho một đơn tuyển",
    text: "Hồ sơ nộp cho đúng công việc đó. Không đủ điều kiện thì không tự chuyển sang xưởng khác.",
    points: ["Kinh nghiệm đúng việc đang tuyển", "Hộ chiếu còn hạn suốt thời gian hợp đồng", "Giấy khám đúng tên người đi"],
    image: photos.aisle,
    alt: "Người đang tìm sách trong thư viện",
  },
  {
    id: "work-day",
    kicker: "Ngày đi",
    title: "Biết ai đón và ngày nào về",
    text: "Trước khi bay, bạn cần biết sân bay, người đón, địa chỉ ở và số của người phụ trách ca. Trước khi hết hạn, cần rõ ngày về và cách trả nhà.",
    points: ["Người đón và địa chỉ nhà", "Cách nhận lương", "Ngày về nước"],
    image: photos.bulbs,
    alt: "Dãy kệ sách và đèn treo",
  },
];

export const studyNotes: PathNote[] = [
  {
    kicker: "Vì sao Đài Loan",
    title: "Gần Việt Nam, tiếng Hoa dùng mỗi ngày",
    text: "Bay thẳng, về nhà không xa. Tiếng Hoa có ở lớp, ở chợ và trên tàu điện. Trường nghề học gắn với xưởng.",
    points: ["Đường bay ngắn, dễ về thăm nhà", "Vừa học vừa dùng tiếng ngoài đời", "Nghề học gắn với việc làm"],
  },
  {
    kicker: "Hệ thống học",
    title: "Học tiếng Hoa trước, chọn ngành sau",
    text: "Người mới vào trung tâm Hoa ngữ, đạt mức tiếng yêu cầu, rồi mới chọn cao đẳng hoặc đại học. Mỗi năm có hai kỳ nhập học: mùa thu và mùa xuân.",
    points: ["Khóa tiếng Hoa là bước đầu", "Mỗi bậc học một bộ hồ sơ", "Tiếng đo bằng TOCFL hoặc chuẩn của trường"],
  },
  {
    kicker: "Hiệu quả",
    title: "Nghe được bài giảng, bằng gắn với việc làm",
    text: "Hết khóa tiếng, bạn ngồi nghe giảng được. Hết bằng nghề, bạn đã tập trong xưởng hoặc bệnh viện. Tốt nghiệp chưa có nghĩa là đã có hợp đồng lao động.",
    points: ["Có mốc tiếng rõ ràng", "Bằng nghề khác bằng học thuật", "Học phí, nhà ở và sinh hoạt tính riêng"],
  },
];

export const studyPrograms: PathCard[] = [
  {
    title: "Khóa Hoa ngữ",
    text: "Dành cho người chưa đủ tiếng để vào ngành. Học theo tuần, có mốc kiểm tra, rồi mới chọn trường.",
  },
  {
    title: "Cao đẳng và đại học nghề",
    text: "Học cơ khí, điện tử, chăm sóc hoặc dịch vụ. Phần lớn thời gian là thực hành.",
  },
  {
    title: "Đại học",
    text: "Chương trình dài hơn. Cần học bạ khá và tiếng Hoa vững hơn khóa nghề.",
  },
];

export const studyPlaces: PathCard[] = [
  {
    title: "Đài Bắc",
    text: "Nhiều trường và trung tâm Hoa ngữ. Đi lại bằng tàu điện thuận tiện. Tiền nhà cao hơn các thành phố khác.",
  },
  {
    title: "Đài Trung",
    text: "Nằm giữa đảo, gần cả trường và khu xưởng. Hợp nếu bạn muốn học xong rồi làm gần trường.",
  },
  {
    title: "Cao Hùng",
    text: "Thành phố cảng phía nam. Có trường, có xưởng và nhiều việc làm theo ca.",
  },
];

export const internNotes: PathNote[] = [
  {
    kicker: "Vì sao thực tập",
    title: "Một kỳ ngắn để biết mình có hợp việc không",
    text: "Trong kỳ thực tập, bạn thấy giờ làm, người hướng dẫn và việc của tuần đầu. Nếu chưa hợp, còn kịp đổi hướng. Hợp đồng lao động ký nhầm thì khó rút.",
    points: ["Biết tên công ty nhận", "Có người hướng dẫn cụ thể", "Biết mình hợp kiểu việc nào"],
  },
  {
    kicker: "Trong kỳ",
    title: "Giấy thực tập khác hợp đồng lao động",
    text: "Công ty gửi thư nhận thực tập. Trường xác nhận nếu bạn còn đang học. Bạn đã tốt nghiệp thì chuyển sang hợp đồng lao động.",
    points: ["Thư nhận ghi việc và thời hạn", "Trường xác nhận còn đi học", "Bảo hiểm và chỗ ở đúng tên bạn"],
  },
  {
    kicker: "Hiệu quả",
    title: "Cuối kỳ có nhận xét của người hướng dẫn",
    text: "Muốn ở lại thì viết hợp đồng mới, có lương, bảo hiểm và ngày về. Tin nhắn không thay cho gia hạn. Trợ cấp thực tập khác nhau theo ngành, không có một mức cho mọi người.",
    points: ["Việc tuần đầu được ghi rõ", "Trợ cấp tùy ngành, không một mức chung", "Ở lại thì phải có hợp đồng"],
  },
];

export const internPrograms: PathCard[] = [
  {
    title: "Nhà hàng và khách sạn",
    text: "Làm phục vụ, bếp hoặc buồng phòng. Các khách sạn đang hợp tác gồm Marriott, Palais de Chine, Capella Taipei, InterContinental Taipei và Farglory Hotel ở Hoa Liên.",
  },
  {
    title: "Xưởng và kỹ thuật",
    text: "Làm theo ca, có đồ bảo hộ và quy trình rõ. Người hướng dẫn làm cùng ca với bạn.",
  },
  {
    title: "Chăm sóc",
    text: "Ca thường dài hơn xưởng. Cần tiếng Hoa để nói với người được chăm, và khám sức khỏe trước khi nhận.",
  },
];

export const internPlaces: PathCard[] = [
  {
    title: "Làm đúng địa chỉ trong thư nhận",
    text: "Bạn làm ở thành phố ghi trong thư mời, không phải thành phố trên ảnh minh họa.",
  },
  {
    title: "Đào Viên và vành đai xưởng",
    text: "Nhiều xưởng ở gần sân bay và khu công nghiệp, không nằm ở trung tâm Đài Bắc.",
  },
  {
    title: "Chỗ ở trong kỳ",
    text: "Có thể ở ký túc xá, nhà công ty hoặc nhà thuê. Ai trả tiền nhà phải được ghi trong thư nhận.",
  },
];

export const workNotes: PathNote[] = [
  {
    kicker: "Vì sao Đài Loan",
    title: "Việc làm phải ghi rõ tên, giờ và lương",
    text: "Các nhóm việc thường gặp là xưởng, điện tử, thực phẩm và chăm sóc. Có chuyến bay thẳng về Việt Nam. Lương phải có trong hợp đồng. Nếu hồ sơ không đúng việc thì không chuyển sang xưởng khác.",
    points: ["Tên việc được ghi rõ", "Biết ngày nào về nước", "Chỉ nhận khi hồ sơ đúng đơn"],
  },
  {
    kicker: "Hợp đồng",
    title: "Ký khi hợp đồng đã ghi đủ các mục chính",
    text: "Cần có lương, giờ làm, bảo hiểm, chỗ ở, thời hạn và ngày về. Hợp đồng phải nói rõ ai đóng bảo hiểm. Tiền nhà là một mục riêng, không trộn vào lương.",
    points: ["Lương ghi trên giấy", "Biết ai đóng bảo hiểm", "Biết tiền nhà có bị trừ vào lương không"],
  },
  {
    kicker: "Hiệu quả",
    title: "Có người đón và có ngày về",
    text: "Trước giờ bay, bạn đã biết sân bay, người đón, địa chỉ ở và số của người phụ trách ca. Lương nhận phải đúng như hợp đồng đã ký.",
    points: ["Có người đón và địa chỉ nhà", "Lương đúng với hợp đồng", "Ngày về được chốt, không để đến tuần cuối"],
  },
];

export const workPrograms: PathCard[] = [
  {
    title: "Cơ khí và xưởng",
    text: "Đứng máy, mặc đồ bảo hộ, làm ca sáng hoặc ca đêm. Khám sức khỏe theo đúng yêu cầu của việc này.",
  },
  {
    title: "Điện tử",
    text: "Thao tác nhỏ trong nhà máy. Làm đúng vị trí đã nhận, không tự đổi sang vị trí khác.",
  },
  {
    title: "Thực phẩm",
    text: "Làm trong khu lạnh hoặc khu nóng, có quy định vệ sinh và đồ bảo hộ riêng.",
  },
  {
    title: "Chăm sóc",
    text: "Việc chính là nói chuyện và chăm người bệnh hoặc người già. Cần tiếng Hoa và sức khỏe phù hợp. Đây là việc chăm sóc, không phải việc nhà máy.",
  },
];

export const workPlaces: PathCard[] = [
  {
    title: "Đào Viên",
    text: "Gần sân bay và khu công nghiệp. Nhiều người mới sang bắt đầu làm ở khu này.",
  },
  {
    title: "Đài Trung",
    text: "Nhiều xưởng ở giữa đảo. Tiền nhà và đường đi làm được ghi trong đơn của công ty đó.",
  },
  {
    title: "Cao Hùng",
    text: "Thành phố cảng phía nam. Nên đọc giờ ca, chỗ ở và đường ra sân bay trước khi nhận lời.",
  },
];
