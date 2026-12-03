import type { Metadata } from "next";

import { HomeLanding } from "@/components/public/home-landing";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Du học và việc làm quốc tế",
  description: site.description,
  openGraph: {
    title: `${site.name} | Du học và việc làm quốc tế`,
    description: site.description,
    images: [
      {
        url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "Khuôn viên đại học",
      },
    ],
  },
};

export default function HomePage() {
  return <HomeLanding />;
}
