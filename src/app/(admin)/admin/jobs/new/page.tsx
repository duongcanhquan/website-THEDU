import type { Metadata } from "next";

import { JobForm } from "@/components/admin/job-form";

export const metadata: Metadata = { title: "Thêm việc làm" };

export default function NewJobPage() {
  return <JobForm job={null} />;
}
