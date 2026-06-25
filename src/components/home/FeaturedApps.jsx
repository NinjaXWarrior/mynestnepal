"use client";

import FeaturedApps from "@/components/ui/FeaturedApps";

export default function HomeFeaturedApps() {
  return (
    <section className="py-6 md:py-12 space-y-0 md:space-y-12 lg:space-y-18">
      <FeaturedApps defaultIndex={3} layout="content-left" />
      <FeaturedApps defaultIndex={5} layout="content-right" />
    </section>
  );
}
