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
  name: "TH EDUINTERNS",
  legalName: "Công ty TNHH TH EDUINTERNS",
  director: "Lê Thị Thanh Huyền",
  description: "Tư vấn du học, thực tập và lao động tại Đài Loan.",
  url: readSiteUrl(),
  website: "https://theduinterns.com.vn",
  websiteLabel: "theduinterns.com.vn",
  email: "contact@theduinterns.com.vn",
  phone: "094 343 26 26",
  phoneHref: "tel:+84943432626",
  address: "80/172 đường Phú Diễn, Bắc Từ Liêm, Hà Nội 100000",
} as const;
