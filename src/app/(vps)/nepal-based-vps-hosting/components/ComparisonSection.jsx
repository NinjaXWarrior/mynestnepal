"use client";

import ComparisonTable1 from "@/components/reusables/ComparisonTable1";
import { Suspense } from "react";

const SLUGS = ["np-1c-2g", "np-2c-4g", "np-3c-6g", "np-4c-8g"];

const PLAN_INFO = {
  title: ["1C / 2G", "2C / 4G", "3C / 6G", "4C / 8G"],
  description: [
    "Affordable hosting for individuals and small businesses.",
    "Enhanced features for growing businesses and organizations.",
    "Advanced tools for ambitious entrepreneurs.",
    "Unparalleled performance for power users.",
  ],
};

const BILLING_OPTIONS = [
  { value: "annually", label: "Annual", divisor: 12 },
  { value: "triennially", label: "3-Year", divisor: 36 },
];

const SECTIONS = [
  {
    id: "compute",
    title: "Compute",
    rows: [
      { label: "vCPU", values: ["1", "2", "3", "4"] },
      { label: "RAM", values: ["2 GB", "4 GB", "6 GB", "8 GB"] },
      { label: "NVMe SSD Storage", values: ["20 GB", "40 GB", "60 GB", "80 GB"] },
    ],
  },
  {
    id: "network",
    title: "Network",
    rows: [
      { label: "Bandwidth", values: ["20 TB", "20 TB", "20 TB", "20 TB"] },
      { label: "Network Speed", values: ["1 Gbps", "1 Gbps", "1 Gbps", "1 Gbps"] },
      { label: "Dedicated IP", values: ["1", "1", "1", "1"] },
    ],
  },
  {
    id: "features",
    title: "Features",
    rows: [
      { label: "Full Root Access", values: [true, true, true, true] },
      { label: "Operating System", values: ["Linux", "Linux", "Linux", "Linux"] },
      { label: "Control Panel", values: ["Optional", "Optional", "Optional", "Optional"] },
      { label: "Snapshot Backup", values: [false, true, true, true] },
      { label: "DDoS Protection", values: [true, true, true, true] },
    ],
  },
  {
    id: "support",
    title: "Support",
    rows: [
      { label: "Managed Support", values: ["Basic", "Standard", "Priority", "Premium"] },
      { label: "24/7 Live Chat", values: [true, true, true, true] },
      { label: "Setup Assistance", values: [false, false, true, true] },
    ],
  },
];

export default function ComparisonSection() {
  return (
    <Suspense>
      <ComparisonTable1
        slugs={SLUGS}
        sections={SECTIONS}
        billingOptions={BILLING_OPTIONS}
        planInfo={PLAN_INFO}
        featuredIndex={2}
        headerBg={"bg-white"}
      />
    </Suspense>
  );
}
