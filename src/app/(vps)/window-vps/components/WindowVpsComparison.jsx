"use client";

import ComparisonTable1 from "@/components/reusables/ComparisonTable1";
import { Suspense } from "react";

const SLUGS = ["np-1c-2g", "np-2c-4g", "np-3c-6g", "np-4c-8g"];

const PLAN_INFO = {
  title: ["1C / 2G", "2C / 4G", "3C / 6G", "4C / 8G"],
  description: [
    "Entry-level Windows VPS for small apps and blogs.",
    "Mid-range Windows VPS for growing websites.",
    "High-performance Windows VPS for demanding apps.",
    "Enterprise-grade Windows VPS for maximum workloads.",
  ],
};

const BILLING_OPTIONS = [
  { value: "annually", label: "Annual", divisor: 12 },
];

const SECTIONS = [
  {
    id: "compute",
    title: "Compute",
    rows: [
      { label: "vCPU", values: ["1", "2", "3", "4"] },
      { label: "RAM", values: ["2 GB", "4 GB", "6 GB", "8 GB"] },
      { label: "NVMe-SSD Storage", values: ["20 GB", "40 GB", "60 GB", "80 GB"] },
    ],
  },
  {
    id: "network",
    title: "Network",
    rows: [
      { label: "Bandwidth", values: ["20 TB", "20 TB", "20 TB", "20 TB"] },
      { label: "Dedicated IP", values: [true, true, true, true] },
      { label: "1 Gbps Network", values: [true, true, true, true] },
    ],
  },
  {
    id: "os",
    title: "Operating System",
    rows: [
      { label: "Full Root Access", values: [true, true, true, true] },
      { label: "Linux OS", values: [true, true, true, true] },
      { label: "Windows OS (Optional)", values: [true, true, true, true] },
    ],
  },
  {
    id: "support",
    title: "Support",
    rows: [
      { label: "24/7 Support", values: [true, true, true, true] },
      { label: "99.9% Uptime", values: [true, true, true, true] },
    ],
  },
];

export default function WindowVpsComparison({ title, content }) {
  return (
    <div className="container w-full">
     

      <Suspense>
        <ComparisonTable1
          slugs={SLUGS}
          sections={SECTIONS}
          billingOptions={BILLING_OPTIONS}
          planInfo={PLAN_INFO}
          featuredIndex={2}
          headerBg="bg-white"
        />
      </Suspense>
    </div>
  );
}
