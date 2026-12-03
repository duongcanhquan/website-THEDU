import type { Metadata } from "next";

import { ProgramForm } from "@/components/admin/program-form";

export const metadata: Metadata = { title: "Thêm chương trình" };

export default function NewProgramPage() {
  return <ProgramForm program={null} />;
}
