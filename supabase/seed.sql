-- Dữ liệu mẫu TH EDU. Chạy sau supabase/migrations/001_init_schema.sql.
-- Ảnh lấy từ images.unsplash.com (campus, sinh viên, kỹ thuật, y tế).

insert into public.programs (
  id, title, slug, category, country, tuition_fee, scholarship_info, duration,
  thumbnail_url, summary, content, is_featured, status, created_at
) values
(
  'a1111111-1111-4111-8111-111111111101',
  'Du học Nhật Bản học bổng toàn phần',
  'du-hoc-nhat-ban-hoc-bong-toan-phan',
  'du-hoc',
  'Nhật Bản',
  'Miễn học phí và sinh hoạt phí theo suất học bổng',
  'Học bổng chính phủ và học bổng trường tư, gồm học phí, ký túc xá và trợ cấp tháng.',
  '4–5 năm đại học, hoặc 2 năm sau cao đẳng',
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80',
  'Lộ trình học tiếng, hồ sơ học bổng và kỳ nhập học tháng 4 hoặc tháng 10 tại các trường đại học Nhật Bản.',
  $p1$<h2>Chương trình dành cho ai</h2><p>Học sinh tốt nghiệp THPT hoặc sinh viên đã có bằng cao đẳng, muốn học đại học tại Nhật bằng học bổng chi trả học phí và sinh hoạt.</p><h2>Điều kiện</h2><ul><li>GPA từ 7,5 trở lên, hoặc thành tích học tập ổn định 3 năm.</li><li>JLPT N3 trước khi nhập học, mục tiêu N2 trong năm đầu.</li><li>Thư giới thiệu của giáo viên và kế hoạch học tập viết rõ ngành.</li></ul><h2>Lộ trình</h2><p>Tháng 1–6: học tiếng và viết nghiên cứu kế hoạch. Tháng 7–9: nộp trường và phỏng vấn. Tháng 10 hoặc tháng 4 năm sau: nhập học.</p>$p1$,
  true,
  'published',
  '2026-09-02 08:00:00+07'
),
(
  'a1111111-1111-4111-8111-111111111102',
  'Du học nghề Đức ngành Điều dưỡng',
  'du-hoc-nghe-duc-dieu-duong',
  'du-hoc',
  'Đức',
  'Miễn học phí nghề; học viên tự chi trả nhà ở tháng đầu',
  'Hỗ trợ tìm cơ sở thực tập có lương đào tạo theo hợp đồng Ausbildung.',
  '3 năm Ausbildung',
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80',
  'Đào tạo điều dưỡng theo mô hình vừa học vừa làm tại bệnh viện và nhà dưỡng lão CHLB Đức.',
  $p2$<h2>Nội dung đào tạo</h2><p>Chăm sóc người bệnh, vệ sinh an toàn, giao tiếp với thân nhân và ghi hồ sơ chăm sóc. Thực hành chiếm phần lớn thời gian tại cơ sở y tế.</p><h2>Điều kiện</h2><ul><li>Tốt nghiệp THPT, sức khỏe đủ tiêu chuẩn khám tuyển.</li><li>Tiếng Đức B1 trước khi sang, B2 trong năm đầu làm việc.</li><li>Lý lịch rõ ràng và sẵn sàng ca trực.</li></ul><h2>Sau tốt nghiệp</h2><p>Học viên được công nhận bằng nghề và có thể ở lại làm việc với hợp đồng điều dưỡng viên.</p>$p2$,
  true,
  'published',
  '2026-09-08 08:00:00+07'
),
(
  'a1111111-1111-4111-8111-111111111103',
  'Du học Hàn Quốc hệ Đại học',
  'du-hoc-han-quoc-he-dai-hoc',
  'du-hoc',
  'Hàn Quốc',
  'Từ 70 đến 140 triệu đồng mỗi năm, tùy trường và ngành',
  'Học bổng nhập học 30–100% học phí kỳ đầu nếu TOPIK và học bạ đạt yêu cầu.',
  '4 năm cử nhân, sau 1 năm tiếng',
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80',
  'Vào đại học Hàn Quốc qua năm dự bị tiếng, ngành quản trị, công nghệ hoặc truyền thông.',
  $p3$<h2>Kỳ nhập học</h2><p>Tháng 3 và tháng 9. Năm đầu học tiếng tại viện của trường, sau đó vào chuyên ngành khi đạt TOPIK 3 hoặc 4.</p><h2>Hồ sơ</h2><ul><li>Học bạ THPT và bằng tốt nghiệp hợp pháp hóa.</li><li>Chứng minh tài chính theo mức trường yêu cầu.</li><li>Kế hoạch học tập một trang, không dùng mẫu chung.</li></ul>$p3$,
  true,
  'published',
  '2026-09-15 08:00:00+07'
),
(
  'a1111111-1111-4111-8111-111111111104',
  'Du học Đài Loan hệ vừa học vừa làm',
  'du-hoc-dai-loan-vua-hoc-vua-lam',
  'du-hoc',
  'Đài Loan',
  'Học phí khoảng 40–70 triệu đồng mỗi năm',
  'Nhà trường giới thiệu việc làm bán thời gian đúng giờ phép của luật.',
  '2 năm cao đẳng hoặc 4 năm đại học',
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80',
  'Học chuyên ngành tại Đài Loan và làm thêm trong khung giờ cho phép để trang trải sinh hoạt.',
  $p4$<h2>Nguyên tắc</h2><p>Việc làm thêm chỉ là phần hỗ trợ chi phí. Buổi học chính khóa là bắt buộc. Chương trình không nhận hồ sơ muốn đi chỉ để làm.</p><h2>Ngành phù hợp</h2><ul><li>Quản trị khách sạn, công nghệ thông tin, cơ điện.</li><li>Tiếng Trung đạt TOCFL A2 trước khi sang, hoặc học dự bị một học kỳ.</li></ul>$p4$,
  false,
  'published',
  '2026-09-20 08:00:00+07'
),
(
  'a1111111-1111-4111-8111-111111111105',
  'Khóa đào tạo tiếng Nhật N5–N2',
  'khoa-dao-tao-tieng-nhat-n5-n2',
  'ngoai-ngu',
  'Việt Nam',
  '18–32 triệu đồng cho toàn lộ trình, chia theo cấp độ',
  'Giảm 15% học phí khi đóng theo lộ trình N5 đến N2.',
  '12–18 tháng',
  'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1600&q=80',
  'Lớp buổi tối và cuối tuần cho người đi làm, mục tiêu JLPT theo từng cấp.',
  $p5$<h2>Cách học</h2><p>Mỗi cấp độ có kiểm tra đầu vào. Lớp tối đa 16 người. Giáo trình gồm chữ, nghe và hội thoại tình huống công việc.</p><ul><li>N5–N4: 6 tháng, 3 buổi mỗi tuần.</li><li>N3–N2: 8–12 tháng, kèm luyện phỏng vấn du học và việc làm.</li></ul>$p5$,
  false,
  'published',
  '2026-10-01 08:00:00+07'
),
(
  'a1111111-1111-4111-8111-111111111106',
  'Đào tạo kỹ năng nghề công nghệ cao',
  'dao-tao-ky-nang-nghe-cong-nghe-cao',
  'dao-tao-nghe',
  'Việt Nam',
  '24–45 triệu đồng mỗi mô-đun',
  'Học viên có cam kết việc làm trong nước được xét hỗ trợ một phần học phí.',
  '4–9 tháng tùy mô-đun',
  'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80',
  'Các mô-đun cơ điện, vận hành dây chuyền và đọc bản vẽ trước khi ứng tuyển đơn hàng nước ngoài.',
  $p6$<h2>Mô-đun</h2><ul><li>Đọc bản vẽ cơ khí và đo lường.</li><li>An toàn điện và vận hành thiết bị bán tự động.</li><li>Kỷ luật ca kíp và báo cáo sự cố.</li></ul><p>Cuối khóa có bài kiểm tra tay nghề. Kết quả được gắn vào hồ sơ ứng tuyển.</p>$p6$,
  true,
  'published',
  '2026-10-06 08:00:00+07'
)
on conflict (slug) do update set
  title = excluded.title,
  category = excluded.category,
  country = excluded.country,
  tuition_fee = excluded.tuition_fee,
  scholarship_info = excluded.scholarship_info,
  duration = excluded.duration,
  thumbnail_url = excluded.thumbnail_url,
  summary = excluded.summary,
  content = excluded.content,
  is_featured = excluded.is_featured,
  status = excluded.status;

insert into public.jobs (
  id, title, slug, country, industry, salary_range, requirements, benefits,
  thumbnail_url, deadline, slots, status, created_at
) values
(
  'b2222222-2222-4222-8222-222222222201',
  'Kỹ sư cơ khí tại Nhật Bản',
  'ky-su-co-khi-tai-nhat-ban',
  'Nhật Bản',
  'Cơ khí chế tạo',
  '28–38 man yên/tháng, chưa gồm tăng ca',
  $j1$Tốt nghiệp cao đẳng hoặc đại học cơ khí. Ít nhất 2 năm vận hành máy CNC hoặc lắp ráp. Tiếng Nhật N3, đọc được bản vẽ. Sức khỏe loại I, chấp nhận ca sản xuất.$j1$,
  'Bảo hiểm xã hội Nhật, nhà ở công ty tháng đầu, một vé máy bay khứ hồi theo hợp đồng 3 năm, tăng lương sau đánh giá năm.',
  'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1600&q=80',
  '2027-03-31',
  12,
  'open',
  '2026-09-12 09:00:00+07'
),
(
  'b2222222-2222-4222-8222-222222222202',
  'Điều dưỡng viên tại CHLB Đức',
  'dieu-duong-vien-tai-duc',
  'Đức',
  'Y tế',
  '2.800–3.400 EUR/tháng trước thuế, theo bang và thâm niên',
  $j2$Bằng điều dưỡng hoặc đã hoàn thành Ausbildung. Tiếng Đức B2. Giấy phép hành nghề hoặc cam kết hoàn tất công nhận bằng trong 12 tháng. Không giới hạn tuổi nếu đủ sức khỏe ca đêm.$j2$,
  'Hợp đồng không xác định thời hạn sau thử việc, hỗ trợ thủ tục công nhận bằng, chỗ ở tháng đầu, bảo hiểm y tế công.',
  'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=80',
  '2027-02-28',
  8,
  'open',
  '2026-09-18 09:00:00+07'
),
(
  'b2222222-2222-4222-8222-222222222203',
  'Kỹ thuật viên bán dẫn tại Đài Loan',
  'ky-thuat-vien-ban-dan-tai-dai-loan',
  'Đài Loan',
  'Bán dẫn',
  '32.000–48.000 TWD/tháng, cộng phụ cấp ca',
  $j3$Trung cấp hoặc cao đẳng điện, điện tử, hóa. Chấp nhận sinh viên mới ra trường nếu đạt bài test vận hành. Tiếng Trung giao tiếp cơ bản hoặc tiếng Anh đọc SOP. Làm việc trong phòng sạch.$j3$,
  'Ký túc xá hoặc phụ cấp nhà, cơm ca, thưởng quý theo nhà máy, đào tạo vận hành thiết bị 6 tuần có lương.',
  'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80',
  '2027-01-15',
  20,
  'open',
  '2026-09-25 09:00:00+07'
),
(
  'b2222222-2222-4222-8222-222222222204',
  'Chuyên viên IT tại Hàn Quốc',
  'chuyen-vien-it-tai-han-quoc',
  'Hàn Quốc',
  'Công nghệ thông tin',
  '2,8–4,2 triệu won/tháng, tùy bậc và tiếng Hàn',
  $j4$Đại học công nghệ thông tin hoặc danh mục sản phẩm tương đương. Ít nhất một trong các mảng: web, dữ liệu, hoặc vận hành hệ thống. TOPIK 3 trở lên, hoặc tiếng Anh làm việc nếu vị trí dùng tiếng Anh.$j4$,
  'Bảo hiểm quốc dân, 15 ngày phép năm đầu, hỗ trợ khóa tiếng Hàn buổi tối, xét visa E-7 theo vị trí.',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80',
  '2026-12-20',
  6,
  'open',
  '2026-10-02 09:00:00+07'
),
(
  'b2222222-2222-4222-8222-222222222205',
  'Kỹ sư xây dựng tại Nhật Bản',
  'ky-su-xay-dung-tai-nhat-ban',
  'Nhật Bản',
  'Xây dựng',
  '30–42 man yên/tháng',
  $j5$Đại học xây dựng hoặc cầu đường. Hai năm giám sát công trường hoặc bóc tách khối lượng. JLPT N3. Sẵn sàng công tác tỉnh và tuân thủ giờ giấc công trường.$j5$,
  'Phụ cấp công trường, bảo hộ và dụng cụ, nhà ở tháng đầu, ôn thi giấy phép liên quan sau năm thứ hai.',
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80',
  '2027-04-30',
  5,
  'open',
  '2026-10-10 09:00:00+07'
),
(
  'b2222222-2222-4222-8222-222222222206',
  'Kỹ thuật viên điện công nghiệp tại Đức',
  'ky-thuat-vien-dien-cong-nghiep-tai-duc',
  'Đức',
  'Điện công nghiệp',
  '2.600–3.200 EUR/tháng trước thuế sau khi công nhận bằng',
  $j6$Bằng trung cấp hoặc cao đẳng điện công nghiệp. Kinh nghiệm tủ điện, PLC cơ bản là lợi thế. Tiếng Đức B1 để vào khóa công nhận, mục tiêu B2 khi làm độc lập. Không nhận hồ sơ chưa khám sức khỏe.$j6$,
  'Hợp đồng đào tạo chuyển tiếp việc làm, hỗ trợ hồ sơ công nhận bằng, bảo hiểm đầy đủ theo luật Đức.',
  'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1600&q=80',
  '2027-03-15',
  10,
  'open',
  '2026-10-16 09:00:00+07'
)
on conflict (slug) do update set
  title = excluded.title,
  country = excluded.country,
  industry = excluded.industry,
  salary_range = excluded.salary_range,
  requirements = excluded.requirements,
  benefits = excluded.benefits,
  thumbnail_url = excluded.thumbnail_url,
  deadline = excluded.deadline,
  slots = excluded.slots,
  status = excluded.status;

insert into public.posts (
  id, title, slug, excerpt, content, thumbnail_url, status, published_at, created_at
) values
(
  'd4444444-4444-4444-8444-444444444401',
  'Lộ trình hồ sơ học bổng du học Nhật Bản',
  'lo-trinh-ho-so-hoc-bong-du-hoc-nhat-ban',
  'Bốn mốc cần chốt trước tháng 6: học bạ, tiếng Nhật, kế hoạch học tập và thư giới thiệu.',
  $post1$<p>Học bổng toàn phần không xét một điểm số. Hội đồng đọc xem người nộp có theo được ngành đó trong bốn năm hay không.</p><h2>Mốc 1. Học bạ</h2><p>Chọn ngành sát với môn mạnh. Một học bạ đều 7,5 ở môn liên quan thuyết phục hơn một học bạ lệch, điểm cao ở môn không dùng tới.</p><h2>Mốc 2. Tiếng Nhật</h2><p>N4 là mức tối thiểu để viết kế hoạch. N3 giúp vòng phỏng vấn đỡ phụ thuộc vào thông dịch. Ghi rõ lịch học, không ghi chung “đang học tiếng”.</p><h2>Mốc 3. Kế hoạch học tập</h2><p>Một trang. Nêu trường, môn muốn học năm nhất, và việc làm sau khi về hoặc ở lại. Tránh đoạn văn khen nước sở tại.</p><h2>Mốc 4. Thư giới thiệu</h2><p>Giáo viên viết việc cụ thể: bài tập, cuộc thi, thói quen nộp bài. Thư khen tính cách chung gần như không có giá trị.</p>$post1$,
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80',
  'published',
  '2026-10-08 07:00:00+07',
  '2026-10-08 07:00:00+07'
),
(
  'd4444444-4444-4444-8444-444444444402',
  'Điều dưỡng Đức: những việc cần biết trước khi ký Ausbildung',
  'dieu-duong-duc-truoc-khi-ky-ausbildung',
  'Hợp đồng đào tạo phải ghi nơi thực tập, mức lương từng năm và người chịu học phí.',
  $post2$<p>Ausbildung điều dưỡng là hợp đồng lao động đào tạo, không phải suất du học tự túc. Đọc hợp đồng trước khi đóng tiền hồ sơ.</p><h2>Ba dòng phải có trong hợp đồng</h2><ul><li>Cơ sở thực tập và bang làm việc.</li><li>Lương đào tạo năm 1, năm 2, năm 3.</li><li>Bên nào trả học phí lý thuyết. Với điều dưỡng công lập, học viên không phải trả học phí trường nghề.</li></ul><h2>Tiếng Đức</h2><p>B1 là cửa vào. Ca trực cần B2. Khóa tiếng sau khi sang nên nằm trong kế hoạch sáu tháng đầu, không để “học sau”.</p><h2>Sức khỏe và ca đêm</h2><p>Nghề có ca đêm và nâng đỡ người bệnh. Khám tuyển loại các trường hợp không làm được việc này. Nói rõ từ đầu để khỏi đứt hợp đồng giữa năm nhất.</p>$post2$,
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80',
  'published',
  '2026-10-18 07:00:00+07',
  '2026-10-18 07:00:00+07'
),
(
  'd4444444-4444-4444-8444-444444444403',
  'Vừa học vừa làm tại Đài Loan: giờ phép và ngân sách',
  'vua-hoc-vua-lam-dai-loan-gio-phep-va-ngan-sach',
  'Lương làm thêm chỉ đủ phần sinh hoạt nếu lịch học không vỡ. Học phí vẫn phải có kế hoạch riêng.',
  $post3$<p>Luật cho phép sinh viên làm thêm theo giờ. Vượt giờ là lý do phổ biến bị nhắc nhở và ảnh hưởng gia hạn cư trú.</p><h2>Ngân sách một tháng</h2><p>Nhà ở, ăn và đi lại nên được tính trước. Khoản làm thêm bù vào sinh hoạt, không dùng để trả hết học phí nếu ca học dày.</p><h2>Chọn ngành</h2><p>Khách sạn, cơ điện và công nghệ thông tin dễ tìm ca phù hợp giờ học. Ngành thí nghiệm dài thường không còn quỹ giờ để làm thêm.</p><h2>Hồ sơ</h2><p>Học bạ, chứng chỉ tiếng Trung hoặc kế hoạch học tiếng học kỳ đầu, và thư giải thích vì sao chọn trường đó. Một thư dùng cho mọi trường sẽ bị nhìn ra ngay.</p>$post3$,
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80',
  'published',
  '2026-10-28 07:00:00+07',
  '2026-10-28 07:00:00+07'
),
(
  'd4444444-4444-4444-8444-444444444404',
  'Hướng nghiệp việc làm quốc tế cho người mới ra trường',
  'huong-nghiep-viec-lam-quoc-te-cho-nguoi-moi-ra-truong',
  'Chọn đơn theo tay nghề đang có. Đổi ngành khi sang nước ngoài làm hồ sơ yếu và thời gian chờ dài.',
  $post4$<p>Đơn hàng kỹ sư, điều dưỡng và kỹ thuật viên đều yêu cầu bằng cấp khớp việc. Người mới ra trường vẫn được xét nếu bài kiểm tra tay nghề đạt và tiếng đủ mức đọc quy trình.</p><h2>Thứ tự nên làm</h2><ol><li>Chọn một ngành và một nước. Làm song song ba hướng thường trượt cả ba.</li><li>Đối chiếu môn đã học với mô tả việc, không đối chiếu với tên cho đẹp.</li><li>Học tiếng tới mức đọc nội quy và nói được một ca làm việc.</li><li>Khám sức khỏe trước khi nộp, nhất là nghề đứng máy và điều dưỡng.</li></ol><h2>Câu hỏi khi tư vấn</h2><p>Hỏi nơi làm, lương ghi trong hợp đồng, thời gian thử việc và chi phí nào học viên phải trả. Câu trả lời phải nằm trên văn bản, không chỉ trong cuộc gọi.</p>$post4$,
  'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80',
  'published',
  '2026-11-06 07:00:00+07',
  '2026-11-06 07:00:00+07'
)
on conflict (slug) do update set
  title = excluded.title,
  excerpt = excluded.excerpt,
  content = excluded.content,
  thumbnail_url = excluded.thumbnail_url,
  status = excluded.status,
  published_at = excluded.published_at;

insert into public.applications (
  id, full_name, phone, email, target_type, target_id, education_level, note, status, created_at
) values
(
  'c3333333-3333-4333-8333-333333333301',
  'Nguyễn Minh Anh',
  '0901000001',
  'minh.anh@example.com',
  'program',
  'a1111111-1111-4111-8111-111111111101',
  'Tốt nghiệp THPT',
  'GPA 8,1. Đang học N4, muốn nộp học bổng kỳ tháng 4.',
  'new',
  '2026-10-14 10:12:00+07'
),
(
  'c3333333-3333-4333-8333-333333333302',
  'Trần Quốc Bảo',
  '0901000002',
  'quoc.bao@example.com',
  'job',
  'b2222222-2222-4222-8222-222222222201',
  'Đại học cơ khí',
  'Hai năm vận hành CNC. Chưa có N3, đang học để thi tháng 12.',
  'new',
  '2026-10-21 14:40:00+07'
),
(
  'c3333333-3333-4333-8333-333333333303',
  'Lê Thu Hà',
  '0901000003',
  'thu.ha@example.com',
  'program',
  'a1111111-1111-4111-8111-111111111102',
  'Cao đẳng điều dưỡng',
  'Đã có B1. Cần tư vấn bang và mức lương Ausbildung năm nhất.',
  'new',
  '2026-11-03 09:05:00+07'
),
(
  'c3333333-3333-4333-8333-333333333304',
  'Phạm Đức Long',
  '0901000004',
  'duc.long@example.com',
  'job',
  'b2222222-2222-4222-8222-222222222203',
  'Cao đẳng điện tử',
  'Mới tốt nghiệp. Muốn biết bài test phòng sạch gồm những phần nào.',
  'consulting',
  '2026-11-06 16:20:00+07'
),
(
  'c3333333-3333-4333-8333-333333333305',
  'Võ Ngọc Lan',
  '0901000005',
  'ngoc.lan@example.com',
  'program',
  'a1111111-1111-4111-8111-111111111103',
  'Tốt nghiệp THPT',
  'Đã TOPIK 2. Cần chọn ngành quản trị hoặc truyền thông.',
  'consulting',
  '2026-11-12 11:00:00+07'
),
(
  'c3333333-3333-4333-8333-333333333306',
  'Đặng Hoàng Nam',
  '0901000006',
  'hoang.nam@example.com',
  'general',
  null,
  'Đại học công nghệ thông tin',
  'Chưa chốt Nhật hay Hàn. Nhờ gọi lại buổi tối sau 19:00.',
  'consulting',
  '2026-11-19 19:30:00+07'
),
(
  'c3333333-3333-4333-8333-333333333307',
  'Bùi Thanh Tâm',
  '0901000007',
  'thanh.tam@example.com',
  'job',
  'b2222222-2222-4222-8222-222222222202',
  'Đại học điều dưỡng',
  'B2 Goethe. Đã khám sức khỏe. Sẵn sàng nhận việc quý 2.',
  'accepted',
  '2026-11-24 08:45:00+07'
),
(
  'c3333333-3333-4333-8333-333333333308',
  'Hoàng Gia Hân',
  '0901000008',
  'gia.han@example.com',
  'program',
  'a1111111-1111-4111-8111-111111111105',
  'Đang đi làm',
  'Đăng ký lộ trình N5 đến N2, lớp tối thứ 2-4-6.',
  'accepted',
  '2026-12-02 13:15:00+07'
)
on conflict (id) do update set
  full_name = excluded.full_name,
  phone = excluded.phone,
  email = excluded.email,
  target_type = excluded.target_type,
  target_id = excluded.target_id,
  education_level = excluded.education_level,
  note = excluded.note,
  status = excluded.status,
  created_at = excluded.created_at;
