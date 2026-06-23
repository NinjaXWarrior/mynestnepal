"use client";

import ComparisonTable1 from "@/components/reusables/ComparisonTable1";

const SLUGS = ["ecommerce-basic", "ecommerce-starter", "ecommerce-extreme"];

const PLAN_INFO = {
  title: ["eCommerce Basic", "eCommerce Starter", "eCommerce Extreme"],
  description: [
    "Launch your online store with essential resources and a single website.",
    "Grow your eCommerce business with unlimited storage and a free domain.",
    "Full-featured store hosting with Google Workspace and Merchant API consultation.",
  ],
};

const BILLING_OPTIONS = [
  { label: "Annually",    value: "annually",    divisor: 12 },
  { label: "Triennially", value: "triennially", divisor: 36 },
];

const SECTIONS = [
  {
    id: "core",
    title: "Core Hosting Resources",
    rows: [
      { label: "Websites",          values: ["1", "3", "∞"],          mixedInfinite: [false, false, true] },
      { label: "NVMe SSD Storage",  values: ["10 GB", "∞", "∞"],      mixedInfinite: [false, true, true]  },
      { label: "Bandwidth",         values: ["∞", "∞", "∞"],           infinite: true                      },
      { label: "Backups",           values: ["Daily", "Daily", "Daily"]                                    },
    ],
  },
  {
    id: "features",
    title: "Features and Technology",
    rows: [
      { label: "Free SSL Certificate",        values: [true, true, true] },
      { label: "cPanel + 1-Click Installer",  values: [true, true, true] },
      { label: "Managed WordPress",           values: [true, true, true] },
      { label: "Multiple PHP Versions",       values: [true, true, true] },
      { label: "PHP, NodeJS & Python Support",values: [true, true, true] },
      { label: "Free Website Migration",      values: [true, true, true] },
    ],
  },
  {
    id: "performance",
    title: "Performance and Support",
    rows: [
      { label: "Dedicated LVE RAM",           values: ["2 GB", "2 GB", "4 GB"] },
      { label: "24/7 Support",                values: [true, true, true]        },
      { label: "Free .COM/.NET/.ORG Domain",  values: [false, true, true]       },
      { label: "Google Workspace Account",    values: [false, false, true]      },
      { label: "Merchant API Consultation",   values: [false, false, true]      },
    ],
  },
];

function Comparision() {
  return (
    <ComparisonTable1
      slugs={SLUGS}
      planInfo={PLAN_INFO}
      billingOptions={BILLING_OPTIONS}
      sections={SECTIONS}
      featuredIndex={2}
      primaryButtonClass="linear-gradient(116deg, #1A326D 28.88%, #045DC3 98.12%)"
            headerBg={"bg-white"}
    />
  );
}

export default Comparision;
