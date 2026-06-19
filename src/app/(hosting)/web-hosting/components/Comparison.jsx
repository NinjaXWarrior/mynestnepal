



 import React from 'react'
 import ComparisonTable1 from "@/components/reusables/ComparisonTable1";

 
 const ComparisonPlansTable = () => {
   return (
     <>
     <ComparisonTable1
             baseMonthlyPrices={{
               starter: 400,
               growth: 800,
               babal: 1400,
               ultimate: 2400,
             }}
             featuredIndex={2}
             planInfo={ALL_PLANS.WEB_HOSTING}
             slugs={COMPARISON_SLUGS['web-hosting']}
             sections={WEB_HOSTING_SECTIONS}
             billingOptions={BILLING_CONFIGS['web-hosting']}
             headerBg="bg-white"
             primaryButtonClass={"linear-gradient(116deg, #1A326D 28.88%, #045DC3 98.12%), linear-gradient(262deg, #8176F0 1.82%, #0078D4 170.92%)"}
           />
     </>
   )
 }
 
 export default ComparisonPlansTable



 export const COMPARISON_SLUGS = {
  "web-hosting": [
    "web-essential",
    "web-plus",
    "web-pro",
    "web-ultimate"
  ],
};

export const HOSTING_TYPES = {
  hostingaccount: ["hostingaccount"],
};

export const ALL_PLANS = {
  WEB_HOSTING: {
    title: [
      "Web Essential",
      "Web Plus",
      "Web Pro",
      "Web Ultimate",
    ],
    description: [
      "Perfect for a single website with standard performance and essential features.",
      "Ideal for small businesses needing multiple websites, daily backups, and more databases.",
      "Designed for growing businesses with unlimited websites, boosted performance, and advanced language support.",
      "Ultimate plan for demanding sites requiring maximum resources, multiple data centers, and 5x performance.",
    ],
  },
};

export const BILLING_CONFIGS = {
  "web-hosting": [
    { label: "Annually", value: "annually", divisor: 12 },
    { label: "Triennially", value: "triennially", divisor: 36 },
  ],
};

export const WEB_HOSTING_SECTIONS = [
  {
    id: "core",
    title: "Core Hosting Resources",
    rows: [
      {
        label: "Websites",
        values: ["1", "5", "∞", "∞"],
        mixedInfinite: [false, false, true, true],
      },
      {
        label: "NVMe SSD Storage",
        values: ["∞", "∞", "∞", "∞"],
        infinite: true,
      },
      {
        label: "Bandwidth",
        values: ["∞", "∞", "∞", "∞"],
        infinite: true,
      },
      {
        label: "MySQL Databases",
        values: ["5", "10", "25", "∞"],
        mixedInfinite: [false, false, false, true],
      },
      {
        label: "E-Mail Accounts",
        values: ["10", "25", "25", "∞"],
        mixedInfinite: [false, false, false, true],
      },
    ],
  },
  {
    id: "performance",
    title: "Performance and Technology",
    rows: [
      {
        label: "Performance",
        values: ["Standard", "Standard", "Boosted", "Boosted"],
      },
      {
        label: "Backups",
        values: ["Weekly", "Daily", "Daily", "Daily"],
      },
      {
        label: "LVE RAM",
        values: ["2 GB", "2 GB", "4 GB", "4 GB"],
      },
      {
        label: "File Limit",
        values: ["1,00,000", "2,50,000", "2,50,000", "5,00,000"],
      },
      {
        label: "Control Panel",
        values: [true, true, true, true],
      },
      {
        label: "Managed WordPress",
        values: [true, true, true, true],
      },
      {
        label: "Multiple PHP Versions",
        values: [true, true, true, true],
      },
      {
        label: "Python/Node.js Support",
        values: [false, false, true, true],
      },
      {
        label: "5x Faster",
        values: [false, false, false, true],
      },
    ],
  },
  {
    id: "security_support",
    title: "Security and Support",
    rows: [
      {
        label: "SSL Certificate",
        values: [true, true, true, true],
      },
      {
        label: "Free Website Migration",
        values: [true, true, true, true],
      },
      {
        label: "24/7 Support",
        values: [true, true, true, true],
      },
      {
        label: "99.99% Uptime Guarantee",
        values: [true, true, true, true],
      },
      {
        label: "Data Centers",
        values: ["Single", "Single", "Multiple", "Multiple"],
      },
      {
        label: "Free .COM/.NET/.ORG Domain",
        values: [false, false, true, true],
      },
    ],
  },
];