"use client";

import ReusablePricing from "@/components/pricing/ReusablePricing";
import { useState } from "react";

const REGIONS = [
  { key: "eu-us-amd", label: "Europe / US (AMD)" },
  { key: "ap-amd", label: "Asia (AMD)" },
];

const AMD_BASE_FEATURES = [
  "<b>Full</b> Root Access",
  "<b>Linux</b> Operating Systems",
  "<b>VPS</b> Management Interface",
  "<b>1 Dedicated</b> IP",
  "<b>1 Gbps</b> Network",
  "<b>20 TB</b> Bandwidth",
];

const REGION_PLANS = {
  "eu-us-amd": [
    {
      slug: "vps-4c-8g-eu-us-amd",
      name: "4C / 8G",
      motto:
        "Suitable for small web applications & blogs that have outgrown shared hosting.",
      features: [
        "<b>4</b> vCPU",
        "<b>8 GB</b> RAM",
        "<b>160 GB</b> NVMe-SSD",
        ...AMD_BASE_FEATURES,
      ],
    },
    {
      slug: "vps-8c-16g-eu-us-amd",
      name: "8C / 16G",
      motto:
        "Scalable resources for growing traffic of small to mid-sized websites and SaaS.",
      features: [
        "<b>8</b> vCPU",
        "<b>16 GB</b> RAM",
        "<b>240 GB</b> NVMe-SSD",
        ...AMD_BASE_FEATURES,
      ],
    },
    {
      slug: "vps-16c-32g-eu-us-amd",
      name: "16C / 32G",
      motto:
        "Designed for advanced web applications and CRM software with fast loading speeds.",
      features: [
        "<b>16</b> vCPU",
        "<b>32 GB</b> RAM",
        "<b>360 GB</b> NVMe-SSD",
        ...AMD_BASE_FEATURES,
      ],
    },
  ],
  "ap-amd": [
    {
      slug: "vps-4c-8g-ap-amd",
      name: "4C / 8G",
      motto:
        "Suitable for small web applications & blogs that have outgrown shared hosting.",
      features: [
        "<b>4</b> vCPU",
        "<b>8 GB</b> RAM",
        "<b>160 GB</b> NVMe-SSD",
        ...AMD_BASE_FEATURES,
      ],
    },
    {
      slug: "vps-8c-16g-ap-amd",
      name: "8C / 16G",
      motto:
        "Scalable resources for growing traffic of small to mid-sized websites and SaaS.",
      features: [
        "<b>8</b> vCPU",
        "<b>16 GB</b> RAM",
        "<b>240 GB</b> NVMe-SSD",
        ...AMD_BASE_FEATURES,
      ],
    },
    {
      slug: "vps-16c-32g-ap-amd",
      name: "16C / 32G",
      motto:
        "Designed for advanced web applications and CRM software with fast loading speeds.",
      features: [
        "<b>16</b> vCPU",
        "<b>32 GB</b> RAM",
        "<b>360 GB</b> NVMe-SSD",
        ...AMD_BASE_FEATURES,
      ],
    },
  ],
};

const REGION_STORE = {
  "eu-us-amd": "vps-eu-us-region-amd",
  "ap-amd": "vps-ap-region-amd",
};

const REGION_FEATURED = {
  "eu-us-amd": "vps-8c-16g-eu-us-amd",
  "ap-amd": "vps-8c-16g-ap-amd",
};

function RegionTabs({ selectedRegion, onSelect }) {
  return (
    <div className="flex items-center justify-center w-full mt-4">
      <div className="flex bg-transparent border border-gray-300 rounded-[46px] px-1 py-1 items-center">
        {REGIONS.map((region) => (
          <button
            key={region.key}
            onClick={() => onSelect(region.key)}
            className={
              selectedRegion === region.key
                ? "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] bg-[#2267EE] text-white transition-all duration-300 cursor-pointer text-[14.5px] font-medium"
                : "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 cursor-pointer text-[14.5px] font-medium"
            }
          >
            {region.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function HostingPlans() {
  const [selectedRegion, setSelectedRegion] = useState("eu-us-amd");

  return (
    <ReusablePricing
      key={selectedRegion}
      title="Choose Your International VPS Hosting Plan"
      titleHighlight="International VPS"
      subtitle="Select a globally deployed VPS plan designed perfectly for your international workloads."
      plans={REGION_PLANS[selectedRegion]}
      defaultBillingCycle="annually"
      featuredPlanSlug={REGION_FEATURED[selectedRegion]}
      containerClassName="bg-[#F8F9FA] xl:py-12"
      headerExtra={
        <RegionTabs
          selectedRegion={selectedRegion}
          onSelect={setSelectedRegion}
        />
      }
      getBuyLink={(slug, cycle) =>
        `https://myaccount.nestwebhost.com/store/${REGION_STORE[selectedRegion]}/${slug}?billingcycle=${cycle}`
      }
    />
  );
}

export default HostingPlans;
