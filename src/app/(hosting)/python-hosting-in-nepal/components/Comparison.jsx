"use client";

import ComparisonTable1 from "@/components/reusables/ComparisonTable1";

// TODO: replace with real slugs once Python products are added to whmcs
const SLUGS = ["python-basic", "python-standard", "python-advanced", "python-ultimate"];

const PLAN_INFO = {
  title: ["Python Basic", "Python Standard", "Python Advanced", "Python Ultimate"],
  description: [
    "Great for small Django or Flask apps with essential hosting resources.",
    "Ideal for growing Python apps with SSH access and daily backups.",
    "Production-ready hosting with WSGI, virtual environments, and more RAM.",
    "Maximum performance for high-traffic Python and Django applications.",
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
      { label: "Python Apps",       values: ["1", "3", "∞", "∞"],        mixedInfinite: [false, false, true, true]  },
      { label: "NVMe SSD Storage",  values: ["5 GB", "20 GB", "∞", "∞"], mixedInfinite: [false, false, true, true]  },
      { label: "Bandwidth",         values: ["∞", "∞", "∞", "∞"],         infinite: true                            },
      { label: "Backups",           values: ["Weekly", "Daily", "Daily", "Daily"]                                    },
      { label: "MySQL Databases",   values: ["3", "10", "∞", "∞"],        mixedInfinite: [false, false, true, true]  },
      { label: "Email Accounts",    values: ["5", "20", "∞", "∞"],        mixedInfinite: [false, false, true, true]  },
    ],
  },
  {
    id: "performance",
    title: "Performance and Technology",
    rows: [
      { label: "Python Versions",        values: [true, true, true, true]          },
      { label: "Django & Flask Support", values: [true, true, true, true]          },
      { label: "WSGI Support",           values: [true, true, true, true]          },
      { label: "Virtual Environments",   values: [false, true, true, true]         },
      { label: "SSH Access",             values: [false, true, true, true]         },
      { label: "Git Deployment",         values: [false, true, true, true]         },
      { label: "LVE RAM",                values: ["1 GB", "2 GB", "4 GB", "8 GB"] },
    ],
  },
  {
    id: "security",
    title: "Security and Support",
    rows: [
      { label: "Free SSL Certificate",       values: [true, true, true, true]                     },
      { label: "Free Website Migration",     values: [false, true, true, true]                    },
      { label: "24/7 Support",               values: [true, true, true, true]                     },
      { label: "99.9% Uptime",               values: [true, true, true, true]                     },
      { label: "Data Centers",               values: ["Single", "Single", "Multiple", "Multiple"] },
      { label: "Free .COM/.NET/.ORG Domain", values: [false, false, true, true]                   },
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
