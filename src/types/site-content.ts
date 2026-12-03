export const sitePages = ["home", "dai-loan", "gioi-thieu", "thuc-tap", "du-hoc", "viec-lam", "cam-nang", "site"] as const;
export const siteSlots = ["hero", "strip", "door", "place", "beat", "banner", "card", "heading", "contact"] as const;

export type SitePage = (typeof sitePages)[number];
export type SiteSlot = (typeof siteSlots)[number];

export type SiteBlock = {
  id: string;
  page: SitePage;
  slot: SiteSlot;
  kicker: string;
  title: string;
  body: string;
  image_url: string;
  image_alt: string;
  href: string;
  sort_order: number;
};

export type MediaAsset = {
  id: string;
  url: string;
  alt: string;
  storage_key: string;
  created_at: string;
};

export type PageSlot = {
  slot: SiteSlot;
  label: string;
};

export type PageCatalogItem = {
  page: SitePage;
  label: string;
  slots: PageSlot[];
};
