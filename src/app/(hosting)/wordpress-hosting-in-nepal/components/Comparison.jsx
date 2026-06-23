"use client";

import ComparisonTable1 from "@/components/reusables/ComparisonTable1";

const SLUGS = ["wordpress-basic", "wordpress-regular", "wordpress-ideal", "wordpress-ultimate"];

const PLAN_INFO = {
  title: ["WordPress Basic", "WordPress Regular", "WordPress Ideal", "WordPress Ultimate"],
  description: [
    "Perfect for a single WordPress site with essential performance and weekly backups.",
    "Ideal for small businesses running up to 3 websites with daily backups.",
    "Great for growing sites needing unlimited websites, LSCache, and more RAM.",
    "Ultimate plan with boosted performance, maximum resources, and all premium features.",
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
      { label: "Performance",         values: ["Basic", "Standard", "Standard", "Boosted"]                              },
      { label: "Websites",            values: ["Single", "3", "∞", "∞"],  mixedInfinite: [false, false, true, true]     },
      { label: "Bandwidth & Storage", values: ["∞", "∞", "∞", "∞"],       infinite: true                               },
      { label: "Backups",             values: ["Weekly", "Daily", "Daily", "Daily"]                                     },
      { label: "E-Mail Accounts",     values: ["3", "5", "10", "∞"],      mixedInfinite: [false, false, false, true]    },
    ],
  },
  {
    id: "performance",
    title: "Performance and Technology",
    rows: [
      { label: "DA Control Panel",          values: [true, true, true, true]                                             },
      { label: "Managed WordPress",         values: [true, true, true, true]                                             },
      { label: "Multiple PHP Versions",     values: [true, true, true, true]                                             },
      { label: "WP Cache Optimization",     values: [true, true, true, true]                                             },
      { label: "LiteSpeed Enabled Servers", values: [true, true, true, true]                                             },
      { label: "LSCache",                   values: [false, true, true, true]                                            },
      { label: "LVE RAM",                   values: ["2 GB", "4 GB", "6 GB", "8 GB"]                                    },
      { label: "File Limit",                values: ["1,00,000", "2,50,000", "5,00,000", "∞"], mixedInfinite: [false, false, false, true] },
    ],
  },
  {
    id: "security",
    title: "Security and Support",
    rows: [
      { label: "Free SSL Certificate",          values: [true, true, true, true]                     },
      { label: "Free Website Migration",        values: [true, true, true, true]                     },
      { label: "24/7 Uptime & 99.99% Uptime",   values: [true, true, true, true]                     },
      { label: "Data Center",                   values: ["Single", "Single", "Multiple", "Multiple"] },
      { label: "Free .COM/.NET/.ORG Domain",    values: [false, false, true, true]                   },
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
            headerBg={"bg-white"}
      primaryButtonClass="linear-gradient(116deg, #1A326D 28.88%, #045DC3 98.12%)"
    />
  );
}

export default Comparision;
