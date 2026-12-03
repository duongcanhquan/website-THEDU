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
        <Shot src={photos.bulbs} kicker="02 · Thực tập" title="Làm việc trong doanh nghiệp" line="Xưởng, văn phòng, dịch vụ. Có chỗ đứng trước khi ký hợp đồng dài." tint="rgba(14,116,144,0.82)" />
      </Sequence>
      <Sequence from={SCENE * 2} durationInFrames={SCENE}>
        <Shot src={photos.laptop} kicker="03 · Lao động" title="Đi làm với điều kiện rõ" line="Lương, chỗ ở, giờ làm và hạn hợp đồng viết thành dòng." tint="rgba(180,83,9,0.78)" />
      </Sequence>
    </Film>
  );
}

export const TAIWAN_DURATION = SCENE * 8;

export function TaiwanFilm() {
  return (
    <Film>
      <Sequence durationInFrames={SCENE}>
        <Shot src={photos.learner} kicker="Du học" title="Bắt đầu từ bàn học" line="Tiếng Hoa và ngành học được viết trước khi đóng hồ sơ." tint="rgba(8,47,73,0.82)" />
      </Sequence>
      <Sequence from={SCENE} durationInFrames={SCENE}>
        <Shot src={photos.circuit} kicker="Xưởng" title="Điện tử là một cửa làm" line="Thao tác nhỏ, ca rõ, hợp đồng ghi lương và chỗ ở." tint="rgba(30,64,175,0.62)" />
      </Sequence>
      <Sequence from={SCENE * 2} durationInFrames={SCENE}>
        <Shot src={photos.cap} kicker="Tốt nghiệp" title="Có ngày nhận mũ" line="Khóa tiếng mở trước. Ngành và thành phố chọn sau." tint="rgba(14,116,144,0.78)" />
      </Sequence>
      <Sequence from={SCENE * 3} durationInFrames={SCENE}>
        <Shot src={photos.bulbs} kicker="Thư viện" title="Sách là việc của tuần" line="Hoa ngữ cần giờ đọc, không chỉ một buổi tư vấn." tint="rgba(3,105,161,0.84)" />
      </Sequence>
      <Sequence from={SCENE * 4} durationInFrames={SCENE}>
        <Shot src={photos.curve} kicker="Kệ sách" title="Chọn ngành từ việc đã học" line="Học bạ và tiếng Hoa quyết định cửa nào mở." tint="rgba(15,118,110,0.76)" />
      </Sequence>
      <Sequence from={SCENE * 5} durationInFrames={SCENE}>
        <Shot src={photos.hands} kicker="Nhóm" title="Thực tập có người hướng dẫn" line="Ca, chỗ đứng và việc tuần đầu phải có tên." tint="rgba(8,47,73,0.8)" />
      </Sequence>
      <Sequence from={SCENE * 6} durationInFrames={SCENE}>
        <Shot src={photos.laptop} kicker="Hồ sơ" title="Giấy tờ khớp từng đơn" line="Thiếu một giấy là chưa đến kỳ bay." tint="rgba(146,64,14,0.82)" />
      </Sequence>
      <Sequence from={SCENE * 7} durationInFrames={SCENE}>
        <Shot src={photos.stack} kicker="Chuẩn bị" title="Ba khoản, không một số gộp" line="Học phí, nhà ở và sinh hoạt viết riêng." tint="rgba(180,83,9,0.8)" />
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
        <Shot src={photos.coffee} kicker="Buổi học" title="Sách mở trên bàn" line="Hoa ngữ là cửa đầu. Ngành học chọn sau, khi học bạ đã rõ." tint="rgba(30,64,175,0.7)" />
      </Sequence>
      <Sequence from={SCENE * 2} durationInFrames={SCENE}>
        <Shot src={photos.aisle} kicker="Buổi học" title="Tìm tài liệu trong thư viện" line="Người đi thực tập thì đổi buổi này thành ca làm." tint="rgba(14,116,144,0.8)" />
      </Sequence>
      <Sequence from={SCENE * 3} durationInFrames={SCENE}>
        <Shot src={photos.stethoscope} kicker="Cuối ca" title="Ca chăm sóc khép ngày" line="Lương và ngày về nằm trong hợp đồng, không nằm trong lời hứa." tint="rgba(146,64,14,0.82)" />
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
        <Shot src={photos.coffee} kicker="Du học" title="Lớp tiếng Hoa mở cửa" line="Nghe được giảng rồi mới vào ngành." tint="rgba(3,105,161,0.84)" />
      </Sequence>
      <Sequence from={PATH} durationInFrames={PATH}>
        <Shot src={photos.aisle} kicker="Học bạ" title="Điểm và tiếng nằm trên hồ sơ" line="Chưa đủ tiếng thì học Hoa ngữ trước, không nhảy ngành." tint="rgba(14,116,144,0.8)" />
      </Sequence>
      <Sequence from={PATH * 2} durationInFrames={PATH}>
        <Shot src={photos.stack} kicker="Trường" title="Sách của từng ngành" line="Thành phố và tên trường phải cùng một dòng." tint="rgba(30,64,175,0.72)" />
      </Sequence>
      <Sequence from={PATH * 3} durationInFrames={PATH}>
        <Shot src={photos.curve} kicker="Chi phí" title="Học phí, nhà, sinh hoạt" line="Ba khoản. Không gộp thành một con số." tint="rgba(3,105,161,0.78)" />
      </Sequence>
    </Film>
  );
}

export const INTERN_DURATION = PATH * 4;

export function InternFilm() {
  return (
    <Film>
      <Sequence durationInFrames={PATH}>
        <Shot src={photos.welder} kicker="Thực tập" title="Đứng trong doanh nghiệp" line="Ca làm, người hướng dẫn, việc của tuần đầu." tint="rgba(180,83,9,0.82)" />
      </Sequence>
      <Sequence from={PATH} durationInFrames={PATH}>
        <Shot src={photos.stethoscope} kicker="Chăm sóc" title="Ca và quy trình" line="Văn phòng một kiểu. Xưởng một kiểu. Chăm sóc một kiểu." tint="rgba(146,64,14,0.8)" />
      </Sequence>
      <Sequence from={PATH * 2} durationInFrames={PATH}>
        <Shot src={photos.grads} kicker="Giấy tờ" title="Thư nhận trước khi bay" line="Nhà trường, doanh nghiệp và bảo hiểm khớp tên." tint="rgba(180,83,9,0.74)" />
      </Sequence>
      <Sequence from={PATH * 3} durationInFrames={PATH}>
        <Shot src={photos.ward} kicker="Sau kỳ" title="Hợp đồng là giấy mới" line="Lời hứa lúc thực tập không thay hợp đồng." tint="rgba(154,52,18,0.78)" />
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
        <Shot src={photos.coffee} kicker="Hợp đồng" title="Sáu dòng trước khi ký" line="Lương, ca, bảo hiểm, chỗ ở, hạn, ngày về." tint="rgba(13,148,136,0.78)" />
      </Sequence>
      <Sequence from={PATH * 2} durationInFrames={PATH}>
        <Shot src={photos.stethoscope} kicker="Điều kiện" title="Sức khỏe theo từng đơn" line="Đứng máy khác với chăm sóc. Tiếng Hoa khác nhau." tint="rgba(15,118,110,0.8)" />
      </Sequence>
      <Sequence from={PATH * 3} durationInFrames={PATH}>
        <Shot src={photos.grads} kicker="Ngày đi" title="Biết người đón trước giờ bay" line="Địa chỉ ca và ngày về nằm trong kế hoạch." tint="rgba(17,94,89,0.82)" />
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
        <Shot src={photos.hands} kicker="Thực tập" title="Thấy ca khách sạn trước khi ký" line="Có tên chỗ đứng, người hướng dẫn và thư nhận." tint="rgba(14,116,144,0.8)" />
      </Sequence>
      <Sequence from={SCENE * 3} durationInFrames={SCENE}>
        <Shot src={photos.ward} kicker="Lao động" title="Hợp đồng đọc được" line="Lương, bảo hiểm, chỗ ở, ngày về. Không ký trên lời nói." tint="rgba(180,83,9,0.8)" />
      </Sequence>
    </Film>
  );
}
