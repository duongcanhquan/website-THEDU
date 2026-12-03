export function allowedImageHosts(): string[] {
  const hosts = ["images.unsplash.com"];
  const raw = process.env.R2_PUBLIC_URL;
  if (!raw) return hosts;
  try {
    hosts.push(new URL(raw).hostname);
  } catch {
    return hosts;
  }
  return hosts;
}

const localImage = /^\/(path|taiwan|brand|news)\/[\w.-]+$/;

export function isAllowedImageUrl(value: string): boolean {
  if (localImage.test(value)) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && allowedImageHosts().includes(url.hostname);
  } catch {
    return false;
  }
}
