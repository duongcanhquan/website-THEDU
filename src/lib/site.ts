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
  description: "Tư vấn du học, thực tập và lao động tại Đài Loan.",
  url: readSiteUrl(),
} as const;
