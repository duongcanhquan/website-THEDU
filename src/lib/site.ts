function readSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return "http://localhost:3000";
  try {
    return new URL(raw).origin;
  } catch {
    return "http://localhost:3000";
  }
}

export const site = {
  name: "TH EDUINTERN",
  description: "Tư vấn du học, đào tạo nghề và việc làm quốc tế tại Nhật Bản, Đức, Hàn Quốc và Đài Loan.",
  url: readSiteUrl(),
} as const;
