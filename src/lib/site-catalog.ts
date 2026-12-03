import type { PageCatalogItem, PageSlot, SitePage, SiteSlot } from "@/types/site-content";

export const pageCatalog: PageCatalogItem[] = [
  {
    page: "home",
    label: "Trang chủ",
    slots: [
      { slot: "heading", label: "Chữ trên banner và ô ứng tuyển" },
      { slot: "hero", label: "Ảnh banner" },
      { slot: "door", label: "Ba hướng" },
      { slot: "strip", label: "Dải cảnh" },
      { slot: "place", label: "Ảnh đất nước" },
    ],
  },
  {
    page: "dai-loan",
    label: "Đài Loan",
    slots: [
      { slot: "heading", label: "Tiêu đề trang" },
      { slot: "beat", label: "Câu chuyện" },
    ],
  },
  {
    page: "gioi-thieu",
    label: "Giới thiệu",
    slots: [
      { slot: "heading", label: "Tiêu đề trang" },
      { slot: "banner", label: "Ảnh đầu trang" },
      { slot: "beat", label: "Câu chuyện" },
    ],
  },
  {
    page: "du-hoc",
    label: "Du học",
    slots: [
      { slot: "heading", label: "Tiêu đề trang" },
      { slot: "card", label: "Ba ảnh mở đầu" },
      { slot: "beat", label: "Câu chuyện" },
    ],
  },
  {
    page: "thuc-tap",
    label: "Thực tập",
    slots: [
      { slot: "heading", label: "Tiêu đề trang" },
      { slot: "card", label: "Ba ảnh mở đầu" },
      { slot: "beat", label: "Câu chuyện" },
    ],
  },
  {
    page: "viec-lam",
    label: "Lao động",
    slots: [
      { slot: "heading", label: "Tiêu đề trang" },
      { slot: "card", label: "Ba ảnh mở đầu" },
      { slot: "beat", label: "Câu chuyện" },
    ],
  },
  {
    page: "cam-nang",
    label: "Cẩm nang",
    slots: [
      { slot: "heading", label: "Tiêu đề banner" },
      { slot: "banner", label: "Ảnh banner" },
    ],
  },
  {
    page: "site",
    label: "Thông tin chung",
    slots: [{ slot: "contact", label: "Chân trang" }],
  },
];

export function slotsFor(page: SitePage): PageSlot[] {
  return pageCatalog.find((item) => item.page === page)?.slots ?? [];
}

export function slotLabel(page: SitePage, slot: SiteSlot): string {
  return slotsFor(page).find((item) => item.slot === slot)?.label ?? slot;
}

export function pageLabel(page: SitePage): string {
  return pageCatalog.find((item) => item.page === page)?.label ?? page;
}
