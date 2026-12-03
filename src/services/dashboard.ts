import { requireStaff } from "@/services/auth";
import type { DashboardOverview } from "@/types/dashboard";

const sampleOverview: DashboardOverview = {
  stats: [
    { id: "students", label: "Học viên", value: "128", hint: "Đang theo học" },
    { id: "classes", label: "Lớp học", value: "12", hint: "Đang mở" },
    { id: "articles", label: "Bài viết", value: "0", hint: "Chưa xuất bản" },
    { id: "staff", label: "Nhân sự", value: "6", hint: "Admin và giáo vụ" },
  ],
  activity: [],
};

export async function getDashboardOverview(): Promise<DashboardOverview> {
  await requireStaff();
  return sampleOverview;
}
