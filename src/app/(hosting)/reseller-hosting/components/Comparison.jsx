"use client";

import ComparisonTable1 from "@/components/reusables/ComparisonTable1";

const SLUGS = ["rh-10", "rh-15", "rh-30", "rh-50", "rh-100"];

const PLAN_INFO = {
  title: ["RH-10", "RH-15", "RH-30", "RH-50", "RH-100"],
  description: [
    "Start reselling with 10 client cPanel accounts and unlimited resources.",
    "Grow your business with 15 client accounts and all standard reseller features.",
    "Popular choice for established resellers with 30 cPanel accounts.",
    "Scale your hosting business with 50 accounts and full reseller capabilities.",
    "Enterprise-grade reselling with up to 100 client cPanel accounts.",
  ],
};

const BILLING_OPTIONS = [
  { label: "Semi-Annually", value: "semiannually", divisor: 6  },
  { label: "Annually",      value: "annually",     divisor: 12 },
];

const SECTIONS = [
  {
    id: "resources",
    title: "Reseller Resources",
    rows: [
      { label: "cPanel Accounts",  values: ["10", "15", "30", "50", "100"]             },
      { label: "NVMe SSD Storage", values: ["∞", "∞", "∞", "∞", "∞"], infinite: true  },
      { label: "Websites",         values: ["∞", "∞", "∞", "∞", "∞"], infinite: true  },
      { label: "Bandwidth",        values: ["∞", "∞", "∞", "∞", "∞"], infinite: true  },
      { label: "Email Accounts",   values: ["∞", "∞", "∞", "∞", "∞"], infinite: true  },
      { label: "No. of Migrations",values: ["∞", "∞", "∞", "∞", "∞"], infinite: true  },
    ],
  },
  {
    id: "features",
    title: "Features and Technology",
    rows: [
      { label: "WHM",                      values: [true, true, true, true, true]                    },
      { label: "cPanel",                   values: [true, true, true, true, true]                    },
      { label: "Private Nameservers",      values: [true, true, true, true, true]                    },
      { label: "Offsite Backup",           values: ["Daily", "Daily", "Daily", "Daily", "Daily"]     },
      { label: "LiteSpeed Web Server",     values: [true, true, true, true, true]                    },
      { label: "Automatic Malware Scanner",values: [true, true, true, true, true]                    },
      { label: "Immunify360 Protection",   values: [true, true, true, true, true]                    },
      { label: "Free SSL Certificate",     values: [true, true, true, true, true]                    },
    ],
  },
  {
    id: "performance",
    title: "Performance",
    rows: [
      { label: "Physical Memory (LVE RAM)", values: ["2 GB",   "2 GB",   "2 GB",   "2 GB",   "2 GB"]   },
      { label: "IOPS",                      values: ["2048",   "2048",   "2048",   "2048",   "2048"]    },
      { label: "I/O Speed",                 values: ["20MB/s", "20MB/s", "20MB/s", "20MB/s", "20MB/s"] },
      { label: "vCPU Cores",                values: ["2",      "2",      "2",      "2",      "2"]       },
    ],
  },
];

function Comparison() {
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

export default Comparison;
