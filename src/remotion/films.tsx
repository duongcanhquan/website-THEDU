import type { ReactNode } from "react";
import { AbsoluteFill, Sequence } from "remotion";

import { photos } from "@/components/public/photos";
import { site } from "@/lib/site";
import { Shot } from "@/remotion/shot";

const SCENE = 120;

function Film({ children }: { children: ReactNode }) {
  return <AbsoluteFill style={{ background: "#082f49" }}>{children}</AbsoluteFill>;
}

export const PATHS_DURATION = SCENE * 3;

export function PathsFilm() {
  return (
    <Film>
      <Sequence durationInFrames={SCENE}>
        <Shot src={photos.cap} kicker="01 · Du học" title="Vào trường Đài Loan" line="Học tiếng Hoa, chọn ngành, nộp hồ sơ đúng kỳ." tint="rgba(3,105,161,0.82)" />
      </Sequence>
      <Sequence from={SCENE} durationInFrames={SCENE}>
        <Shot src={photos.bulbs} kicker="02 · Thực tập" title="Làm việc trong doanh nghiệp" line="Xưởng, văn phòng hoặc dịch vụ. Biết chỗ làm trước khi ký dài hạn." tint="rgba(14,116,144,0.82)" />
      </Sequence>
      <Sequence from={SCENE * 2} durationInFrames={SCENE}>
        <Shot src={photos.laptop} kicker="03 · Lao động" title="Đi làm khi điều kiện đã rõ" line="Lương, chỗ ở, giờ làm và thời hạn nằm trong hợp đồng." tint="rgba(180,83,9,0.78)" />
      </Sequence>
    </Film>
  );
}

export const TAIWAN_DURATION = SCENE * 8;

export function TaiwanFilm() {
  return (
    <Film>
      <Sequence durationInFrames={SCENE}>
        <Shot src={photos.learner} kicker="Du học" title="Bắt đầu từ bàn học" line="Chọn tiếng Hoa và ngành học trước khi nộp hồ sơ." tint="rgba(8,47,73,0.82)" />
      </Sequence>
      <Sequence from={SCENE} durationInFrames={SCENE}>
        <Shot src={photos.circuit} kicker="Xưởng" title="Điện tử là một hướng đi làm" line="Thao tác nhỏ, ca rõ, hợp đồng ghi lương và chỗ ở." tint="rgba(30,64,175,0.62)" />
      </Sequence>
      <Sequence from={SCENE * 2} durationInFrames={SCENE}>
        <Shot src={photos.cap} kicker="Tốt nghiệp" title="Có ngày nhận bằng" line="Học tiếng trước. Chọn ngành và thành phố sau." tint="rgba(14,116,144,0.78)" />
      </Sequence>
      <Sequence from={SCENE * 3} durationInFrames={SCENE}>
        <Shot src={photos.bulbs} kicker="Thư viện" title="Tiếng Hoa cần giờ đọc mỗi tuần" line="Một buổi tư vấn không thay cho việc học tiếng." tint="rgba(3,105,161,0.84)" />
      </Sequence>
      <Sequence from={SCENE * 4} durationInFrames={SCENE}>
        <Shot src={photos.curve} kicker="Kệ sách" title="Chọn ngành gần với việc đã học" line="Học bạ và tiếng Hoa quyết định trường nào nhận." tint="rgba(15,118,110,0.76)" />
      </Sequence>
      <Sequence from={SCENE * 5} durationInFrames={SCENE}>
        <Shot src={photos.hands} kicker="Nhóm" title="Thực tập có người hướng dẫn" line="Giờ làm, chỗ làm và việc tuần đầu phải được ghi rõ." tint="rgba(8,47,73,0.8)" />
      </Sequence>
      <Sequence from={SCENE * 6} durationInFrames={SCENE}>
        <Shot src={photos.laptop} kicker="Hồ sơ" title="Giấy tờ đúng với từng đơn" line="Thiếu một giấy thì chưa đến ngày bay." tint="rgba(146,64,14,0.82)" />
      </Sequence>
      <Sequence from={SCENE * 7} durationInFrames={SCENE}>
        <Shot src={photos.stack} kicker="Chuẩn bị" title="Ba khoản chi phí tính riêng" line="Học phí, nhà ở và sinh hoạt không gộp một số." tint="rgba(180,83,9,0.8)" />
      </Sequence>
    </Film>
  );
}

export const LIFE_DURATION = SCENE * 4;

export function LifeFilm() {
  return (
    <Film>
      <Sequence durationInFrames={SCENE}>
        <Shot src={photos.writing} kicker="Buổi sáng" title="Hồ sơ và bài tiếng Hoa" line="Người đi học mở ngày bằng lớp. Người đi làm mở ngày bằng ca." tint="rgba(3,105,161,0.82)" />
      </Sequence>
      <Sequence from={SCENE} durationInFrames={SCENE}>
        <Shot src={photos.coffee} kicker="Buổi học" title="Sách mở trên bàn" line="Học tiếng Hoa trước. Chọn ngành sau, khi học bạ đã rõ." tint="rgba(30,64,175,0.7)" />
      </Sequence>
      <Sequence from={SCENE * 2} durationInFrames={SCENE}>
        <Shot src={photos.aisle} kicker="Buổi học" title="Tìm tài liệu trong thư viện" line="Người đi thực tập thì buổi này là ca làm tại công ty." tint="rgba(14,116,144,0.8)" />
      </Sequence>
      <Sequence from={SCENE * 3} durationInFrames={SCENE}>
        <Shot src={photos.stethoscope} kicker="Cuối ca" title="Hết ca chăm sóc là hết ngày" line="Lương và ngày về phải có trong hợp đồng, không chỉ là lời hứa." tint="rgba(146,64,14,0.82)" />
      </Sequence>
    </Film>
  );
}

const PATH = 90;

export const STUDY_DURATION = PATH * 4;

export function StudyFilm() {
  return (
    <Film>
      <Sequence durationInFrames={PATH}>
        <Shot src={photos.coffee} kicker="Du học" title="Lớp tiếng Hoa là bước đầu" line="Nghe được bài giảng rồi mới vào ngành." tint="rgba(3,105,161,0.84)" />
      </Sequence>
      <Sequence from={PATH} durationInFrames={PATH}>
        <Shot src={photos.aisle} kicker="Học bạ" title="Điểm và tiếng nằm trên hồ sơ" line="Chưa đủ tiếng thì học Hoa ngữ trước, không nhảy ngành." tint="rgba(14,116,144,0.8)" />
      </Sequence>
      <Sequence from={PATH * 2} durationInFrames={PATH}>
        <Shot src={photos.stack} kicker="Trường" title="Mỗi ngành một chương trình" line="Tên trường và thành phố phải khớp với hồ sơ." tint="rgba(30,64,175,0.72)" />
      </Sequence>
      <Sequence from={PATH * 3} durationInFrames={PATH}>
        <Shot src={photos.curve} kicker="Chi phí" title="Học phí, nhà, sinh hoạt" line="Ba khoản riêng. Không gộp thành một con số." tint="rgba(3,105,161,0.78)" />
      </Sequence>
    </Film>
  );
}

export const INTERN_DURATION = PATH * 4;

export function InternFilm() {
  return (
    <Film>
      <Sequence durationInFrames={PATH}>
        <Shot src={photos.welder} kicker="Thực tập" title="Làm trong doanh nghiệp" line="Giờ làm, người hướng dẫn và việc của tuần đầu." tint="rgba(180,83,9,0.82)" />
      </Sequence>
      <Sequence from={PATH} durationInFrames={PATH}>
        <Shot src={photos.stethoscope} kicker="Chăm sóc" title="Mỗi chỗ một cách làm" line="Văn phòng, xưởng và chăm sóc là ba việc khác nhau." tint="rgba(146,64,14,0.8)" />
      </Sequence>
      <Sequence from={PATH * 2} durationInFrames={PATH}>
        <Shot src={photos.grads} kicker="Giấy tờ" title="Thư nhận trước khi bay" line="Trường, công ty và bảo hiểm phải ghi đúng tên bạn." tint="rgba(180,83,9,0.74)" />
      </Sequence>
      <Sequence from={PATH * 3} durationInFrames={PATH}>
        <Shot src={photos.ward} kicker="Sau kỳ" title="Ở lại thì cần hợp đồng mới" line="Lời hứa lúc thực tập không thay cho hợp đồng." tint="rgba(154,52,18,0.78)" />
      </Sequence>
    </Film>
  );
}

export const WORK_DURATION = PATH * 4;

export function WorkFilm() {
  return (
    <Film>
      <Sequence durationInFrames={PATH}>
        <Shot src={photos.circuit} kicker="Lao động" title="Xưởng cần người đúng việc" line="Cơ khí, điện tử, thực phẩm, chăm sóc." tint="rgba(15,118,110,0.84)" />
      </Sequence>
      <Sequence from={PATH} durationInFrames={PATH}>
        <Shot src={photos.coffee} kicker="Hợp đồng" title="Đọc hợp đồng trước khi ký" line="Lương, ca, bảo hiểm, chỗ ở, thời hạn và ngày về." tint="rgba(13,148,136,0.78)" />
      </Sequence>
      <Sequence from={PATH * 2} durationInFrames={PATH}>
        <Shot src={photos.stethoscope} kicker="Điều kiện" title="Sức khỏe theo từng việc" line="Đứng máy khác chăm sóc. Yêu cầu tiếng Hoa cũng khác." tint="rgba(15,118,110,0.8)" />
      </Sequence>
      <Sequence from={PATH * 3} durationInFrames={PATH}>
        <Shot src={photos.grads} kicker="Ngày đi" title="Biết người đón trước giờ bay" line="Địa chỉ làm, chỗ ở và ngày về đã có trong kế hoạch." tint="rgba(17,94,89,0.82)" />
      </Sequence>
    </Film>
  );
}

export const COMPANY_DURATION = SCENE * 4;

export function CompanyFilm() {
  return (
    <Film>
      <Sequence durationInFrames={SCENE}>
        <Shot src={photos.skyline} kicker={site.name} title="Du học và lao động ở Đài Loan" line="Thực tập có nhà hàng, khách sạn, và một kỳ ba tháng tại Singapore." tint="rgba(124,45,18,0.72)" />
      </Sequence>
      <Sequence from={SCENE} durationInFrames={SCENE}>
        <Shot src={photos.books} kicker="Du học" title="Chọn trường trước khi đóng tiền" line="Ngành, học phí, chỗ ở và mốc tiếng Hoa được ghi trước." tint="rgba(3,105,161,0.82)" />
      </Sequence>
      <Sequence from={SCENE * 2} durationInFrames={SCENE}>
        <Shot src={photos.hands} kicker="Thực tập" title="Biết ca khách sạn trước khi ký" line="Có chỗ làm, người hướng dẫn và thư nhận." tint="rgba(14,116,144,0.8)" />
      </Sequence>
      <Sequence from={SCENE * 3} durationInFrames={SCENE}>
        <Shot src={photos.ward} kicker="Lao động" title="Hợp đồng phải đọc được" line="Lương, bảo hiểm, chỗ ở và ngày về. Không ký chỉ vì lời nói." tint="rgba(180,83,9,0.8)" />
      </Sequence>
    </Film>
  );
}
