import type { ReactNode } from "react";
import { AbsoluteFill, Sequence } from "remotion";

import { photos } from "@/components/public/photos";
import { Shot } from "@/remotion/shot";

const SCENE = 96;

function Film({ children }: { children: ReactNode }) {
  return <AbsoluteFill style={{ background: "#082f49" }}>{children}</AbsoluteFill>;
}

export const PATHS_DURATION = SCENE * 3;

export function PathsFilm() {
  return (
    <Film>
      <Sequence durationInFrames={SCENE}>
        <Shot src={photos.students} kicker="01 · Du học" title="Vào trường Đài Loan" line="Học tiếng Hoa, chọn ngành, nộp hồ sơ đúng kỳ." tint="rgba(3,105,161,0.82)" />
      </Sequence>
      <Sequence from={SCENE} durationInFrames={SCENE}>
        <Shot src={photos.intern} kicker="02 · Thực tập" title="Làm việc trong doanh nghiệp" line="Xưởng, văn phòng, dịch vụ. Có chỗ đứng trước khi ký hợp đồng dài." tint="rgba(14,116,144,0.82)" />
      </Sequence>
      <Sequence from={SCENE * 2} durationInFrames={SCENE}>
        <Shot src={photos.work} kicker="03 · Lao động" title="Đi làm với điều kiện rõ" line="Lương, chỗ ở, giờ làm và hạn hợp đồng viết thành dòng." tint="rgba(180,83,9,0.78)" />
      </Sequence>
    </Film>
  );
}

export const TAIWAN_DURATION = SCENE * 5;

export function TaiwanFilm() {
  return (
    <Film>
      <Sequence durationInFrames={SCENE}>
        <Shot src={photos.taipei} kicker="Đài Loan" title="Đảo của thành phố và núi" line="Đài Bắc, Đài Trung, Cao Hùng. Biển một bên, núi một bên." tint="rgba(8,47,73,0.78)" />
      </Sequence>
      <Sequence from={SCENE} durationInFrames={SCENE}>
        <Shot src={photos.skyline} kicker="Thành phố" title="Đài Bắc thức cùng tháp 101" line="Tàu điện, phố thương mại, núi phía sau nhà cao tầng." tint="rgba(30,64,175,0.55)" />
      </Sequence>
      <Sequence from={SCENE * 2} durationInFrames={SCENE}>
        <Shot src={photos.classroom} kicker="Du học" title="Trường mở cho người mới" line="Khóa Hoa ngữ, cao đẳng, đại học. Lộ trình theo học bạ." tint="rgba(3,105,161,0.8)" />
      </Sequence>
      <Sequence from={SCENE * 3} durationInFrames={SCENE}>
        <Shot src={photos.work} kicker="Việc làm" title="Xưởng và công nghệ cần người" line="Điện tử, cơ khí, thực phẩm, chăm sóc. Việc cụ thể, không lời hứa chung." tint="rgba(146,64,14,0.78)" />
      </Sequence>
      <Sequence from={SCENE * 4} durationInFrames={SCENE}>
        <Shot src={photos.students} kicker="Tiềm năng" title="Gần Việt Nam, cửa còn rộng" line="Bay ngắn. Người chuẩn bị tiếng Hoa và hồ sơ đúng hạn vẫn có lối vào." tint="rgba(15,118,110,0.72)" />
      </Sequence>
    </Film>
  );
}

export const COMPANY_DURATION = SCENE * 4;

export function CompanyFilm() {
  return (
    <Film>
      <Sequence durationInFrames={SCENE}>
        <Shot src={photos.taipei} kicker="TH EDUINTERN" title="Chỉ làm việc với Đài Loan" line="Một nước. Ba hướng: du học, thực tập, lao động." tint="rgba(124,45,18,0.72)" />
      </Sequence>
      <Sequence from={SCENE} durationInFrames={SCENE}>
        <Shot src={photos.campus} kicker="Du học" title="Chọn trường trước khi đóng tiền" line="Ngành, học phí, chỗ ở và mốc tiếng Hoa được ghi trước." tint="rgba(3,105,161,0.82)" />
      </Sequence>
      <Sequence from={SCENE * 2} durationInFrames={SCENE}>
        <Shot src={photos.intern} kicker="Thực tập" title="Thử việc trong môi trường thật" line="Biết ca làm, người hướng dẫn và việc được giao." tint="rgba(14,116,144,0.8)" />
      </Sequence>
      <Sequence from={SCENE * 3} durationInFrames={SCENE}>
        <Shot src={photos.care} kicker="Lao động" title="Hợp đồng đọc được" line="Lương, bảo hiểm, chỗ ở, ngày về. Không ký trên lời nói." tint="rgba(180,83,9,0.8)" />
      </Sequence>
    </Film>
  );
}
