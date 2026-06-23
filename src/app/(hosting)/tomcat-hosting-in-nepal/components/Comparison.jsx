"use client";

import ComparisonTable1 from "@/components/reusables/ComparisonTable1";

// TODO: replace with real slugs once Tomcat products are added to whmcs
const SLUGS = ["tomcat-basic", "tomcat-standard", "tomcat-advanced", "tomcat-ultimate"];

const PLAN_INFO = {
  title: ["Tomcat Basic", "Tomcat Standard", "Tomcat Advanced", "Tomcat Ultimate"],
  description: [
    "Perfect for small Java web apps running on Apache Tomcat with essential resources.",
    "Ideal for growing Java applications needing SSH access and daily backups.",
    "Production-ready Tomcat hosting with JVM tuning and multiple data centers.",
    "Maximum performance for high-traffic Java and enterprise web applications.",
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
      { label: "Java Apps",         values: ["1", "3", "∞", "∞"],        mixedInfinite: [false, false, true, true]  },
      { label: "NVMe SSD Storage",  values: ["10 GB", "30 GB", "∞", "∞"], mixedInfinite: [false, false, true, true] },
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
      { label: "Apache Tomcat",       values: [true, true, true, true]           },
      { label: "Java / JDK Versions", values: [true, true, true, true]           },
      { label: "Servlet & JSP Support",values: [true, true, true, true]          },
      { label: "SSH Access",          values: [false, true, true, true]          },
      { label: "JVM Memory Tuning",   values: [false, false, true, true]         },
      { label: "Dedicated JVM",       values: [false, false, false, true]        },
      { label: "LVE RAM",             values: ["2 GB", "4 GB", "8 GB", "16 GB"] },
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
