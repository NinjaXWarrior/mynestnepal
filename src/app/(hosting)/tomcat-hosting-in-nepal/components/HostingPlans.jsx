"use client";

import ReusablePricing from "@/components/pricing/ReusablePricing";
import { useState } from "react";

// Feature lists (only feature strings are kept, dividers & bg removed)
const c2g4 = [
  { feature: "<b>2</b> vCPU" },
  { feature: "<b>4 GB</b> RAM" },
  { feature: "<b>40 GB</b> nvme-SSD" },
  { feature: "<b>20 TB</b> Bandwidth" },
  { feature: "<b>1 Dedicated</b> IP" },
  { feature: "<b>1 Gbps</b> Network" },
  { feature: "<b>Full</b> Root Access" },
  { feature: "<b>Linux</b> Operating Systems" },
  { feature: "<b>VPS</b> Management Interface" },
];

const c4g8 = [
  { feature: "<b>4</b> vCPU" },
  { feature: "<b>8 GB</b> RAM" },
  { feature: "<b>80 GB</b> nvme-SSD" },
  { feature: "<b>20 TB</b> Bandwidth" },
  { feature: "<b>1 Dedicated</b> IP" },
  { feature: "<b>1 Gbps</b> Network" },
  { feature: "<b>Full</b> Root Access" },
  { feature: "<b>Linux</b> Operating Systems" },
  { feature: "<b>VPS</b> Management Interface" },
];

const c8g16 = [
  { feature: "<b>8</b> vCPU" },
  { feature: "<b>16 GB</b> RAM" },
  { feature: "<b>160 GB</b> nvme-SSD" },
  { feature: "<b>20 TB</b> Bandwidth" },
  { feature: "<b>1 Dedicated</b> IP" },
  { feature: "<b>1 Gbps</b> Network" },
  { feature: "<b>Full</b> Root Access" },
  { feature: "<b>Linux</b> Operating Systems" },
  { feature: "<b>VPS</b> Management Interface" },
];

const c16g32 = [
  { feature: "<b>16</b> vCPU" },
  { feature: "<b>32 GB</b> RAM" },
  { feature: "<b>320 GB</b> nvme-SSD" },
  { feature: "<b>20 TB</b> Bandwidth" },
  { feature: "<b>1 Dedicated</b> IP" },
  { feature: "<b>1 Gbps</b> Network" },
  { feature: "<b>Full</b> Root Access" },
  { feature: "<b>Linux</b> Operating Systems" },
  { feature: "<b>VPS</b> Management Interface" },
];

const c4g8euusamd = [
  { feature: "<b>4</b> vCPU" },
  { feature: "<b>8 GB</b> RAM" },
  { feature: "<b>160 GB</b> nvme-SSD" },
  { feature: "<b>20 TB</b> Bandwidth" },
  { feature: "<b>1 Dedicated</b> IP" },
  { feature: "<b>1 Gbps</b> Network" },
  { feature: "<b>Full</b> Root Access" },
  { feature: "<b>Linux</b> Operating Systems" },
  { feature: "<b>VPS</b> Management Interface" },
];

const c8g16euusamd = [
  { feature: "<b>8</b> vCPU" },
  { feature: "<b>16 GB</b> RAM" },
  { feature: "<b>240 GB</b> nvme-SSD" },
  { feature: "<b>20 TB</b> Bandwidth" },
  { feature: "<b>1 Dedicated</b> IP" },
  { feature: "<b>1 Gbps</b> Network" },
  { feature: "<b>Full</b> Root Access" },
  { feature: "<b>Linux</b> Operating Systems" },
  { feature: "<b>VPS</b> Management Interface" },
];

const c16g32euusamd = [
  { feature: "<b>16</b> vCPU" },
  { feature: "<b>32 GB</b> RAM" },
  { feature: "<b>360 GB</b> nvme-SSD" },
  { feature: "<b>20 TB</b> Bandwidth" },
  { feature: "<b>1 Dedicated</b> IP" },
  { feature: "<b>1 Gbps</b> Network" },
  { feature: "<b>Full</b> Root Access" },
  { feature: "<b>Linux</b> Operating Systems" },
  { feature: "<b>VPS</b> Management Interface" },
];

// Region definition: each region has a list of plans
const regions = {
  "eu-intel": [
    { slug: "vps-2c-4g-eu-in", name: "2C / 4G", motto: "Affordable web hosting for individuals and small businesses.", features: c2g4.map(i => i.feature), store: "vps-eu-region-intel", disabled: false },
    { slug: "vps-4c-8g-eu-in", name: "4C / 8G", motto: "Affordable web hosting for individuals and small businesses.", features: c4g8.map(i => i.feature), store: "vps-eu-region-intel", disabled: false },
    { slug: "vps-8c-16g-eu-in", name: "8C / 16G", motto: "Affordable web hosting for individuals and small businesses.", features: c8g16.map(i => i.feature), store: "vps-eu-region-intel", disabled: false },
    { slug: "vps-16c-32g-eu-in", name: "16C / 32G", motto: "Affordable web hosting for individuals and small businesses.", features: c16g32.map(i => i.feature), store: "vps-eu-region-intel", disabled: false },
  ],
  "eu-us-amd": [
    { slug: "vps-2c-4g-eu-us-amd", name: "2C / 4G", motto: "Affordable web hosting for individuals and small businesses.", features: c2g4.map(i => i.feature), store: "vps-eu-us-region-amd", disabled: true }, // out of stock
    { slug: "vps-4c-8g-eu-us-amd", name: "4C / 8G", motto: "Affordable web hosting for individuals and small businesses.", features: c4g8euusamd.map(i => i.feature), store: "vps-eu-us-region-amd", disabled: false },
    { slug: "vps-8c-16g-eu-us-amd", name: "8C / 16G", motto: "Affordable web hosting for individuals and small businesses.", features: c8g16euusamd.map(i => i.feature), store: "vps-eu-us-region-amd", disabled: false },
    { slug: "vps-16c-32g-eu-us-amd", name: "16C / 32G", motto: "Affordable web hosting for individuals and small businesses.", features: c16g32euusamd.map(i => i.feature), store: "vps-eu-us-region-amd", disabled: false },
  ],
  "ap-amd": [
    { slug: "vps-2c-4g-ap-amd", name: "2C / 4G", motto: "Affordable web hosting for individuals and small businesses.", features: c2g4.map(i => i.feature), store: "vps-ap-region-amd", disabled: true }, // out of stock
    { slug: "vps-4c-8g-ap-amd", name: "4C / 8G", motto: "Affordable web hosting for individuals and small businesses.", features: c4g8euusamd.map(i => i.feature), store: "vps-ap-region-amd", disabled: false },
    { slug: "vps-8c-16g-ap-amd", name: "8C / 16G", motto: "Affordable web hosting for individuals and small businesses.", features: c8g16euusamd.map(i => i.feature), store: "vps-ap-region-amd", disabled: false },
    { slug: "vps-16c-32g-ap-amd", name: "16C / 32G", motto: "Affordable web hosting for individuals and small businesses.", features: c16g32euusamd.map(i => i.feature), store: "vps-ap-region-amd", disabled: false },
  ],
};

export default function HostingPlans() {
  const [selectedRegion, setSelectedRegion] = useState("eu-intel");

  // Build the plans array for the current region
  const plans = regions[selectedRegion];

  // Custom buy‑link generator: builds the WHMCS URL based on slug and region
  const getBuyLink = (slug, billingCycle, { refFrom }) => {
    if (billingCycle !== "annually") billingCycle = "annually"; // only annually supported
    const plan = plans.find(p => p.slug === slug);
    if (!plan || plan.disabled) return "#"; // out of stock
    return `https://myaccount.nestwebhost.com/store/${plan.store}/${slug}?billingcycle=${billingCycle}`;
  };

  return (
    <div className="bg-[#F8F9FA] xl:py-10">
      {/* Region Toggle - placed above the reusable pricing table */}
      <div className="flex items-center justify-center w-full mt-12 pb-10  relative">
        <div className="flex bg-transparent border border-gray-300 rounded-[46px] px-1 py-1 font-normal text-[13px] md:text-[14px] relative items-center justify-center">
          {["eu-intel", "eu-us-amd", "ap-amd"].map((region) => (
            <div
              key={region}
              className={
                selectedRegion === region
                  ? "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] bg-[#1D2A3B] text-white transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] font-medium"
                  : "whitespace-nowrap py-2.5 px-4 md:px-10 rounded-[36px] hover:bg-gray-100/75 transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center justify-center gap-0.5 text-[14.5px] font-medium"
              }
              onClick={() => setSelectedRegion(region)}
            >
              {region === "eu-intel" && "Europe (Intel)"}
              {region === "eu-us-amd" && "Europe/US (AMD)"}
              {region === "ap-amd" && "Asia (AMD)"}
            </div>
          ))}
        </div>
      </div>

      <ReusablePricing
        title="Choose Your Tomcat Hosting Plan"
        titleHighlight="Tomcat Hosting"
        subtitle="Compare hosting prices and choose the best plan to easily scale your Java resources."
        plans={plans}
        featuresTitle="All plans billed annually"
        currencyLabel="All Price in NPR"
        disclaimer=""
        activeOffer="none"
        refFrom="none"
        defaultBillingCycle="annually"
        // Billing toggle is hidden because there's only one cycle
        hideBillingToggle={true}
        featuredPlanSlug="" // no featured plan
        getBuyLink={getBuyLink}
        containerClassName={""}
      />
    </div>
  );
}