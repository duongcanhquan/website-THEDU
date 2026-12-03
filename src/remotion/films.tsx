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
        <Shot src={photos.learner} kicker="Du học" title="Nghe, nói, đọc, viết" line="Khóa tiếng Hoa có bài kiểm tra. Học phí khóa tiếng nộp riêng." tint="rgba(3,105,161,0.82)" />
      </Sequence>
      <Sequence from={SCENE} durationInFrames={SCENE}>
        <Shot src={photos.dining} kicker="Thực tập" title="Phục vụ bàn hoặc dọn phòng" line="Thư nhận ghi tên khách sạn, giờ làm và người hướng dẫn." tint="rgba(14,116,144,0.82)" />
      </Sequence>
      <Sequence from={SCENE * 2} durationInFrames={SCENE}>
        <Shot src={photos.sign} kicker="Lao động" title="Ký khi giấy đã ghi đủ" line="Lương, giờ làm, bảo hiểm, chỗ ở, thời hạn và ngày về." tint="rgba(180,83,9,0.78)" />
      </Sequence>
    </Film>
  );
}

export const TAIWAN_DURATION = SCENE * 4;

export function TaiwanFilm() {
  return (
    <Film>
      <Sequence durationInFrames={SCENE}>
        <Shot src={photos.skyline} kicker="Đất nước" title="Núi ở giữa, biển bốn phía" line="Đài Bắc ở mũi bắc. Cao Hùng ở mũi nam." tint="rgba(8,47,73,0.72)" />
      </Sequence>
      <Sequence from={SCENE} durationInFrames={SCENE}>
        <Shot src={photos.taroko} kicker="Hoa Liên" title="Rừng Taroko phía đông" line="Đường xuyên đảo đi giữa vách đá và rừng thông." tint="rgba(20,83,45,0.72)" />
      </Sequence>
      <Sequence from={SCENE * 2} durationInFrames={SCENE}>
        <Shot src={photos.lake} kicker="Hồ Nhật Nguyệt" title="Hồ giữa vòng núi" line="Quê của người Thao, ở Nam Đầu." tint="rgba(3,105,161,0.72)" />
      </Sequence>
      <Sequence from={SCENE * 3} durationInFrames={SCENE}>
        <Shot src={photos.festival} kicker="Dân tộc" title="Nhiều dòng người trên một đảo" line="Lễ hội mùa màng của các dân tộc bản địa." tint="rgba(146,64,14,0.72)" />
      </Sequence>
    </Film>
  );
}

export const LIFE_DURATION = SCENE * 4;

export function LifeFilm() {
  return (
    <Film>
      <Sequence durationInFrames={SCENE}>
        <Shot src={photos.tea} kicker="Buổi sáng" title="Sương trên đồi trà" line="Trà ô long trồng trên sườn, ngay phía trên Đài Bắc." tint="rgba(20,83,45,0.7)" />
      </Sequence>
      <Sequence from={SCENE} durationInFrames={SCENE}>
        <Shot src={photos.temple} kicker="Giữa phố" title="Đền Longshan ở Vạn Hoa" line="Mái ngói đỏ nằm giữa đường xe và nhà phố." tint="rgba(146,64,14,0.7)" />
      </Sequence>
      <Sequence from={SCENE * 2} durationInFrames={SCENE}>
        <Shot src={photos.market} kicker="Buổi tối" title="Chợ đêm mở đèn" line="Trà sữa trân châu, hàng quán và người đứng ăn." tint="rgba(30,64,175,0.72)" />
      </Sequence>
      <Sequence from={SCENE * 3} durationInFrames={SCENE}>
        <Shot src={photos.jiufen} kicker="Đêm" title="Đèn lồng trên phố Cửu Phần" line="Phố núi nhìn xuống biển." tint="rgba(154,52,18,0.74)" />
      </Sequence>
    </Film>
  );
}

const PATH = 90;

export type ReelFrame = { src: string; kicker: string; title: string; line: string; tint: string };

export const FRAME_LENGTH = PATH;

export function FrameReel({ frames }: { frames: ReelFrame[] }) {
  return <Reel frames={frames} />;
}

function Reel({ frames }: { frames: ReelFrame[] }) {
  return (
    <Film>
      {frames.map((frame, index) => (
        <Sequence key={`${frame.title}-${index}`} from={PATH * index} durationInFrames={PATH}>
          <Shot src={frame.src} kicker={frame.kicker} title={frame.title} line={frame.line} tint={frame.tint} />
        </Sequence>
      ))}
    </Film>
  );
}

export const STUDY_DURATION = PATH * 3;

export function StudyFilm() {
  return (
    <Reel
      frames={[
        { src: photos.taipei, kicker: "Đài Bắc", title: "Bay thẳng, học bằng tiếng Hoa", line: "Đài Loan có chuyến bay thẳng từ Việt Nam.", tint: "rgba(3,105,161,0.78)" },
        { src: photos.market, kicker: "Chợ đêm", title: "Tiếng Hoa dùng cả ngoài lớp", line: "Tiếng Hoa dùng để gọi món, hỏi đường và đi tàu.", tint: "rgba(30,64,175,0.74)" },
        { src: photos.learner, kicker: "Khóa tiếng", title: "Khóa tiếng có bài kiểm tra", line: "Học phí khóa tiếng nộp riêng, không gộp học phí ngành.", tint: "rgba(14,116,144,0.78)" },
      ]}
    />
  );
}

export const STUDY_LEVEL_DURATION = PATH * 3;

export function StudyLevelFilm() {
  return (
    <Reel
      frames={[
        { src: photos.welder, kicker: "Cao đẳng nghề", title: "Cao đẳng nghề học bằng thực hành", line: "Nhiều giờ hàn, đứng máy và thực hành hơn là nghe giảng.", tint: "rgba(3,105,161,0.8)" },
        { src: photos.circuit, kicker: "Điện tử", title: "Điện tử lắp trên bảng mạch", line: "Lắp và kiểm tra linh kiện trên bảng mạch.", tint: "rgba(14,116,144,0.78)" },
        { src: photos.cap, kicker: "Đại học", title: "Bằng đại học khác hợp đồng", line: "Nhận bằng là xong việc học. Đi làm cần hợp đồng riêng.", tint: "rgba(30,64,175,0.74)" },
      ]}
    />
  );
}

export const STUDY_FILE_DURATION = PATH * 3;

export function StudyFileFilm() {
  return (
    <Reel
      frames={[
        { src: photos.dorm, kicker: "Tiền nhà", title: "Học phí, nhà ở và sinh hoạt", line: "Ba khoản này ghi trên ba giấy khác nhau.", tint: "rgba(3,105,161,0.78)" },
        { src: photos.sign, kicker: "Hồ sơ", title: "Bay sau giấy nhập học và visa", line: "Hồ sơ gồm đơn, học bạ, hộ chiếu và ảnh.", tint: "rgba(14,116,144,0.78)" },
        { src: photos.skyline, kicker: "Nơi học", title: "Tiền nhà theo từng thành phố", line: "Đài Bắc thường cao hơn Đài Trung và Cao Hùng.", tint: "rgba(8,47,73,0.72)" },
      ]}
    />
  );
}

export const INTERN_DURATION = PATH * 3;

export function InternFilm() {
  return (
    <Reel
      frames={[
        { src: photos.learner, kicker: "Đang đi học", title: "Dành cho sinh viên chưa tốt nghiệp", line: "Đã nhận bằng thì xem mục lao động, vì đó là hợp đồng.", tint: "rgba(180,83,9,0.8)" },
        { src: photos.sign, kicker: "Thư nhận", title: "Thư nhận khác hợp đồng lao động", line: "Thư ghi tên công ty, việc làm, giờ làm và người hướng dẫn.", tint: "rgba(146,64,14,0.76)" },
        { src: photos.dining, kicker: "Nhà hàng", title: "Nhà hàng: bàn, bếp hoặc buồng", line: "Những tuần đầu thường là bưng món, dọn bàn hoặc phụ bếp.", tint: "rgba(154,52,18,0.76)" },
      ]}
    />
  );
}

export const INTERN_PLACE_DURATION = PATH * 3;

export function InternPlaceFilm() {
  return (
    <Reel
      frames={[
        { src: photos.room, kicker: "Buồng phòng", title: "Buồng phòng thay ga, kiểm tra phòng", line: "Ca làm và người cùng ca phải có trong thư nhận.", tint: "rgba(180,83,9,0.78)" },
        { src: photos.welder, kicker: "Xưởng", title: "Xưởng làm theo ca, có bảo hộ", line: "Thư nhận ghi tên xưởng, giờ ca và người hướng dẫn.", tint: "rgba(146,64,14,0.78)" },
        { src: photos.care, kicker: "Người cao tuổi", title: "Chăm sóc người cao tuổi", line: "Cần nghe được tiếng Hoa và khám sức khỏe trước khi nhận.", tint: "rgba(154,52,18,0.76)" },
      ]}
    />
  );
}

export const INTERN_AFTER_DURATION = PATH * 3;

export function InternAfterFilm() {
  return (
    <Reel
      frames={[
        { src: photos.skyline, kicker: "Địa chỉ", title: "Địa chỉ ghi trên thư nhận", line: "Nhiều xưởng ở Đào Viên, không nằm dưới Đài Bắc 101.", tint: "rgba(180,83,9,0.76)" },
        { src: photos.dorm, kicker: "Chỗ ở", title: "Tiền phòng ghi riêng trong thư", line: "Ký túc xá, nhà công ty hoặc nhà thuê. Trợ cấp theo ngành.", tint: "rgba(146,64,14,0.76)" },
        { src: photos.cap, kicker: "Hết kỳ", title: "Ở lại phải ký hợp đồng mới", line: "Tin nhắn không phải giấy gia hạn.", tint: "rgba(154,52,18,0.78)" },
      ]}
    />
  );
}

export const WORK_DURATION = PATH * 3;

export function WorkFilm() {
  return (
    <Reel
      frames={[
        { src: photos.skyline, kicker: "Đài Loan", title: "Một việc, một hợp đồng", line: "Lương nằm trong hợp đồng. Hồ sơ không đúng việc thì không tự chuyển.", tint: "rgba(15,118,110,0.8)" },
        { src: photos.sign, kicker: "Hợp đồng", title: "Đọc đủ điều khoản trước khi ký", line: "Lương, giờ làm, bảo hiểm, chỗ ở, thời hạn và ngày về.", tint: "rgba(13,148,136,0.78)" },
        { src: photos.dorm, kicker: "Chỗ ở", title: "Hợp đồng ghi phòng và tiền phòng", line: "Phòng công ty, phòng chung hoặc nhà thuê. Tiền phòng viết riêng.", tint: "rgba(17,94,89,0.78)" },
      ]}
    />
  );
}

export const WORK_JOB_DURATION = PATH * 4;

export function WorkJobFilm() {
  return (
    <Reel
      frames={[
        { src: photos.welder, kicker: "Xưởng cơ khí", title: "Xưởng cơ khí ghi ca và lương", line: "Hợp đồng ghi tên xưởng, ca và lương trước khi ký.", tint: "rgba(15,118,110,0.8)" },
        { src: photos.circuit, kicker: "Điện tử", title: "Điện tử đúng vị trí đã nhận", line: "Không tự chuyển sang chuyền khác.", tint: "rgba(13,148,136,0.76)" },
        { src: photos.kitchen, kicker: "Bếp", title: "Bếp có ca và giấy khám riêng", line: "Ca bếp và giấy khám khác với ca đứng máy hàn.", tint: "rgba(17,94,89,0.76)" },
        { src: photos.care, kicker: "Người cao tuổi", title: "Chăm sóc là hợp đồng riêng", line: "Cần tiếng Hoa. Hồ sơ xưởng không dùng cho việc này.", tint: "rgba(15,118,110,0.78)" },
      ]}
    />
  );
}

export const WORK_DAY_DURATION = PATH * 2;

export function WorkDayFilm() {
  return (
    <Reel
      frames={[
        { src: photos.taipei, kicker: "Ngày bay", title: "Có người đón và địa chỉ phòng", line: "Cần tên người đón, địa chỉ phòng và số người phụ trách ca.", tint: "rgba(13,148,136,0.76)" },
        { src: photos.room, kicker: "Ngày về", title: "Về nước đúng ngày đã ký", line: "Ngày về nằm trong hợp đồng, không hỏi vào tuần cuối.", tint: "rgba(17,94,89,0.78)" },
      ]}
    />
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
        <Shot src={photos.learner} kicker="Du học" title="Tiếng Hoa, nghề hoặc đại học" line="Học phí, tiền nhà và sinh hoạt là ba giấy riêng." tint="rgba(3,105,161,0.82)" />
      </Sequence>
      <Sequence from={SCENE * 2} durationInFrames={SCENE}>
        <Shot src={photos.dining} kicker="Thực tập" title="Thư nhận khác hợp đồng" line="Thư nhận ghi tên chỗ làm và người hướng dẫn." tint="rgba(14,116,144,0.8)" />
      </Sequence>
      <Sequence from={SCENE * 3} durationInFrames={SCENE}>
        <Shot src={photos.sign} kicker="Lao động" title="Đọc hợp đồng trước khi ký" line="Lương, bảo hiểm, chỗ ở và ngày về phải có trước lúc ký." tint="rgba(180,83,9,0.8)" />
      </Sequence>
    </Film>
  );
}
