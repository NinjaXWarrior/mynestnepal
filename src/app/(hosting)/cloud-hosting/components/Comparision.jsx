"use client";

import ComparisonTable1 from "@/components/reusables/ComparisonTable1";

const SLUGS = ["cloud-thikka", "cloud-ramro", "cloud-babaal", "cloud-mazzako"];

const PLAN_INFO = {
  title: ["Cloud Thikka", "Cloud Ramro", "Cloud Babaal", "Cloud Mazzako"],
  description: [
    "Ideal for personal websites and blogs with essential hosting features.",
    "Great for small businesses needing more websites and daily backups.",
    "Perfect for growing businesses with unlimited resources and advanced features.",
    "Ultimate cloud plan with maximum resources and all premium features.",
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
      { label: "Websites",          values: ["1", "5", "∞", "∞"],    mixedInfinite: [false, false, true, true] },
      { label: "NVMe SSD Storage",  values: ["5 GB", "∞", "∞", "∞"], mixedInfinite: [false, true, true, true]  },
      { label: "Bandwidth",         values: ["∞", "∞", "∞", "∞"],    infinite: true                            },
      { label: "Backups",           values: ["Weekly", "Daily", "Daily", "Daily"]                               },
      { label: "MySQL Databases",   values: ["10", "30", "∞", "∞"],   mixedInfinite: [false, false, true, true] },
      { label: "Email Accounts",    values: ["10", "50", "∞", "∞"],   mixedInfinite: [false, false, true, true] },
    ],
  },
  {
    id: "performance",
    title: "Performance and Technology",
    rows: [
      { label: "cPanel + 1-Click Install",       values: [true, true, true, true]           },
      { label: "Managed WordPress",              values: [true, true, true, true]           },
      { label: "Multiple PHP Versions",          values: [true, true, true, true]           },
      { label: "PHP, Node.js & Python Support",  values: [true, true, true, true]           },
      { label: "LVE RAM",                        values: ["2 GB", "2 GB", "2 GB", "4 GB"]  },
    ],
  },
  {
    id: "security",
    title: "Security and Support",
    rows: [
      { label: "Free SSL Certificate",           values: [true, true, true, true]                          },
      { label: "Free Website Migration",         values: [true, true, true, true]                          },
      { label: "24/7 Support",                   values: [true, true, true, true]                          },
      { label: "99.9% Uptime",                   values: [true, true, true, true]                          },
      { label: "Data Centers",                   values: ["Single", "Single", "Multiple", "Multiple"]      },
      { label: "Free .COM/.NET/.ORG Domain",     values: [false, false, true, true]                        },
      { label: "Anycast Nameservers",            values: [false, false, true, true]                        },
      { label: "SSH Access",                     values: [false, true, true, true]                         },
      { label: "Google Workspace Account",       values: [false, false, false, true]                       },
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
