"use client";

import ReusablePricing from "@/components/pricing/ReusablePricing";

const VPS_PLANS = [
  {
    slug: "np-1c-2g",
    name: "1C / 2G",
    motto: "Affordable web hosting for individuals and small businesses.",
    features: [
      "<b>1</b> vCPU",
      "<b>2 GB</b> RAM",
      "<b>20 GB</b> nvme-SSD",
      "<b>20 TB</b> Bandwidth",
      "<b>1 Dedicated</b> IP",
      "<b>1 Gbps</b> Network",
      "<b>Full</b> Root Access",
      "<b>Linux</b> Operating Systems",
    ],
  },
  {
    slug: "np-2c-4g",
    name: "2C / 4G",
    motto: "Enhanced rich-features for growing businesses and organizations.",
    features: [
      "<b>2</b> vCPU",
      "<b>4 GB</b> RAM",
      "<b>40 GB</b> nvme-SSD",
      "<b>20 TB</b> Bandwidth",
      "<b>1 Dedicated</b> IP",
      "<b>1 Gbps</b> Network",
      "<b>Full</b> Root Access",
      "<b>Linux</b> Operating Systems",
    ],
  },
  {
    slug: "np-3c-6g",
    name: "3C / 6G",
    motto: "Advanced tools for ambitious entrepreneurs for their success.",
    features: [
      "<b>3</b> vCPU",
      "<b>6 GB</b> RAM",
      "<b>60 GB</b> nvme-SSD",
      "<b>20 TB</b> Bandwidth",
      "<b>1 Dedicated</b> IP",
      "<b>1 Gbps</b> Network",
      "<b>Full</b> Root Access",
      "<b>Linux</b> Operating Systems",
    ],
  },
  {
    slug: "np-4c-8g",
    name: "4C / 8G",
    motto: "Unparalleled performance and unlimited resources for power users.",
    features: [
      "<b>4</b> vCPU",
      "<b>8 GB</b> RAM",
      "<b>80 GB</b> nvme-SSD",
      "<b>20 TB</b> Bandwidth",
      "<b>1 Dedicated</b> IP",
      "<b>1 Gbps</b> Network",
      "<b>Full</b> Root Access",
      "<b>Linux</b> Operating Systems",
    ],
  },
];

function HostingPlans() {
  return (
    <ReusablePricing
      title="Choose Your Nepal-based VPS Hosting Plan"
      titleHighlight="Nepal-based VPS"
      subtitle="Select a scalable VPS server configuration tailored perfectly to your workload. "
      plans={VPS_PLANS}
      defaultBillingCycle="annually"
      featuredPlanSlug="np-3c-6g"
      getBuyLink={(slug, cycle) =>
        `https://myaccount.nestwebhost.com/store/nepal-based-vps-hosting/${slug}?billingcycle=${cycle}`
      }
      containerClassName={"bg-[#F8F9FA] xl:py-12"}
    />
  );
}

export default HostingPlans;
