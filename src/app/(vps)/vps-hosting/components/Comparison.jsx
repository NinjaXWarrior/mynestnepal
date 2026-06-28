"use client";

import ComparisonTable1 from "@/components/reusables/ComparisonTable1";
import { Suspense, useState } from "react";

const REGIONS = [
  { key: "eu-us-amd", label: "EU / US (AMD)" },
  { key: "ap-amd", label: "Asia Pacific (AMD)" },
];

const BILLING_OPTIONS = [
  { value: "annually", label: "Annual", divisor: 12 },
];

const REGION_SLUGS = {
  "eu-us-amd": ["vps-4c-8g-eu-us-amd", "vps-8c-16g-eu-us-amd", "vps-16c-32g-eu-us-amd"],
  "ap-amd": ["vps-4c-8g-ap-amd", "vps-8c-16g-ap-amd", "vps-16c-32g-ap-amd"],
};

const REGION_PLAN_INFO = {
  "eu-us-amd": {
    title: ["4C / 8G", "8C / 16G", "16C / 32G"],
    description: [
      "Entry-level AMD VPS for growing workloads.",
      "Mid-range AMD VPS for production sites.",
      "High-performance AMD VPS for demanding apps.",
    ],
  },
  "ap-amd": {
    title: ["4C / 8G", "8C / 16G", "16C / 32G"],
    description: [
      "Entry-level AMD VPS optimised for Asia Pacific.",
      "Mid-range AMD VPS for Asia Pacific production.",
      "High-performance AMD VPS for Asia Pacific apps.",
    ],
  },
};

const SECTIONS_AMD = [
  {
    id: "compute",
    title: "Compute",
    rows: [
      { label: "vCPU", values: ["4", "8", "16"] },
      { label: "RAM", values: ["8 GB", "16 GB", "32 GB"] },
      { label: "NVMe-SSD Storage", values: ["80 GB", "160 GB", "320 GB"] },
    ],
  },
  {
    id: "network",
    title: "Network",
    rows: [
      { label: "Bandwidth", values: ["20 TB", "20 TB", "20 TB"] },
      { label: "Dedicated IP", values: ["1", "1", "1"] },
      { label: "Network Speed", values: ["1 Gbps", "1 Gbps", "1 Gbps"] },
    ],
  },
  {
    id: "server",
    title: "Server",
    rows: [
      { label: "Full Root Access", values: [true, true, true] },
      { label: "Linux OS Support", values: [true, true, true] },
      { label: "VPS Management Interface", values: [true, true, true] },
      { label: "SSH Access", values: [true, true, true] },
    ],
  },
  {
    id: "services",
    title: "Services",
    rows: [
      { label: "Free Website Migration", values: [true, true, true] },
      { label: "24/7 Support", values: [true, true, true] },
      { label: "99.9% Uptime", values: [true, true, true] },
      { label: "Snapshot / Backup", values: [true, true, true] },
      { label: "DDoS Protection", values: [true, true, true] },
    ],
  },
  {
    id: "advanced",
    title: "Advanced",
    rows: [
      { label: "Priority Support", values: [false, true, true] },
      { label: "Dedicated Resources", values: [false, true, true] },
      { label: "Custom Firewall Rules", values: [false, false, true] },
    ],
  },
];

export default function InternationalVpsComparison() {
  const [selectedRegion, setSelectedRegion] = useState("eu-us-amd");

  return (
    <div className="container mx-auto w-full">
      <Suspense>
        <ComparisonTable1
          key={selectedRegion}
          slugs={REGION_SLUGS[selectedRegion]}
          sections={SECTIONS_AMD}
          billingOptions={BILLING_OPTIONS}
          planInfo={REGION_PLAN_INFO[selectedRegion]}
          featuredIndex={1}
          headerBg="bg-white"
        />
      </Suspense>
    </div>
  );
}
