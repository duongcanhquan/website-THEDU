import type { Metadata } from "next";

import { HomeLanding } from "@/components/public/home-landing";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Du học, thực tập và lao động Đài Loan",
  description: site.description,
  openGraph: {
    title: `${site.name} | Du học, thực tập và lao động Đài Loan`,
    description: site.description,
    images: [
      {
        url: "https://images.unsplash.com/photo-1470004914212-05527e49370b?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "Đài Bắc 101",
      },
    ],
  },
};

export default function HomePage() {
  return <HomeLanding />;
}
