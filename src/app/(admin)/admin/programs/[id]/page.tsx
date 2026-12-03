import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProgramForm } from "@/components/admin/program-form";
import { getProgram } from "@/services/programs";

export const metadata: Metadata = { title: "Sửa chương trình" };

export default async function EditProgramPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const program = await getProgram(id);
  if (!program) notFound();
  return <ProgramForm program={program} />;
}
