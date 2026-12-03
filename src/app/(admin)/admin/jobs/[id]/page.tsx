import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JobForm } from "@/components/admin/job-form";
import { getJob } from "@/services/jobs";

export const metadata: Metadata = { title: "Sửa việc làm" };

export default async function EditJobPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = await getJob(id);
  if (!job) notFound();
  return <JobForm job={job} />;
}
