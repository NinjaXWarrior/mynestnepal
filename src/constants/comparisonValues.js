export const COMPARISON_SLUGS = {
  "microsoft-365": [
    "business-basic-with-teams",
    "business-standard-1",
    "business-premium",
    "apps-for-business",
  ],
  "microsoft-ltsc-2024": [
    "office-ltsc-standard-2024",
    "office-ltsc-professional-plus-2024",
    "office-ltsc-standard-for-mac-2024",
    "apps-for-business",
  ],
  "microsoft-defender": [
    "microsoft-defender-for-office-365-plan-1",
    "microsoft-defender-for-office-365-plan-2"
  ],
  "microsoft-powerbi": [
    "power-bi-pro",
    "power-bi-premium"
  ]
};

export const HOSTING_TYPES = {
  hostingaccount: ["hostingaccount"],
};

export const ALL_PLANS = {
  MICROSOFT_365: {
    title: [
      "Business Basic",
      "Business Standard",
      "Business Premium",
      "Apps for business",
    ],
    description: [
      "Suitable for individuals and small teams needing essential Microsoft 365 apps, email, and basic cloud storage.",
      "Suitable for growing businesses needing desktop Office apps, professional email, and better collaboration tools.",
      "Suitable for businesses needing advanced security, device management, and full Microsoft 365 protection.",
      "Suitable for businesses needing advanced security, device management, and full Microsoft 365 protection.",
    ],
  },
  MICROSOFT_LTSC_2024: {
    title: [
      "Office LTSC Standard for Mac 2024",
      "Office LTSC Standard 2024",
      "Office LTSC Professional Plus 2024",
      "Apps for business",
    ],
    description: [
      "Suitable for individuals and small teams needing essential Microsoft 365 apps, email, and basic cloud storage.",
      "Suitable for growing businesses needing desktop Office apps, professional email, and better collaboration tools.",
      "Suitable for businesses needing advanced security, device management, and full Microsoft 365 protection.",
      "Suitable for businesses needing advanced security, device management, and full Microsoft 365 protection.",
    ],
  },
   MICROSOFT_DEFENDER: {
    title: [
      "Microsoft Defender Business Pro",
      "Microsoft Defender Business Premium",
    ],
    description: [
      "Suitable for individuals and small teams needing essential Microsoft 365 apps, email, and basic cloud storage.",
      "Suitable for growing businesses needing desktop Office apps, professional email, and better collaboration tools."
    ],
  },
  MICROSOFT_POWERBI: {
    title: [
      "Power BI Pro",
      "MPower BI Premium",
    ],
    description: [
      "Suitable for individuals and small teams needing essential Microsoft 365 apps, email, and basic cloud storage.",
      "Suitable for growing businesses needing desktop Office apps, professional email, and better collaboration tools."
    ],
  },
};

export const BILLING_CONFIGS = {
  "google-workspace": [
    // { label: "Triennially", value: "triennially", divisor: 36 },
    { label: "Annually", value: "annually", divisor: 12 },
  ],
  "microsoft-ltsc-2024": [
    { label: "Annually", value: "annually", divisor: 12 },
  ],
  "microsoft-defender": [
    { label: "Annually", value: "annually", divisor: 12 },
  ],
  "microsoft-powerbi": [
    { label: "Annually", value: "annually", divisor: 12 },
  ],
};

export const MICROSOFT_365_SECTIONS = [
  {
    id: "core",
    title: "Core Hosting Resources",
    rows: [
      {
        label: "Websites",
        values: ["1 Website", "∞", "∞", "∞"],
        mixedInfinite: [false, true, true, true],
      },
      {
        label: "Subdomains",
        values: ["∞", "∞", "∞", "∞"],
        infinite: true,
      },
      {
        label: "NVMe SSD Storage",
        values: ["∞", "∞", "∞", "∞"],
        infinite: true,
      },

      {
        label: "Databases",
        values: ["3 MySQL", "Unlimited", "Unlimited", "Unlimited"],
        mixedInfinite: [false, true, true, true],
      },
      {
        label: "Email Accounts",
        values: ["5", "10", "Unlimited", "Unlimited"],
        mixedInfinite: [false, false, true, true],
      },
      {
        label: "Individual Mailbox Size",
        values: ["1 GB", "3 GB", "10 GB", "10 GB"],
      },
      {
        label: "Hourly send limit",
        values: ["100", "100", "100", "100"],
      },
    ],
  },
  {
    id: "performance",
    title: "Performance and Technology",
    rows: [
      {
        label: "LVE RAM",
        values: ["1 GB", "2 GB", "3 GB", "4 GB"],
      },
      {
        label: "LVE vCore",
        values: ["2 vCore", "2 vCore", "2 vCore", "2 vCore"],
      },
      {
        label: "I/O usage",
        values: ["10Mb/s", "10Mb/s", "10Mb/s", "10Mb/s"],
      },
      {
        label: "IOPS",
        values: ["1024", "1024", "1024", "1024"],
      },
      {
        label: "Inode Limit",
        values: ["2,00,000", "2,50,000", "3,00,000", "5,00,000"],
      },
      {
        label: "Entry Process",
        values: ["20", "20", "30", "30"],
      },
      {
        label: "LiteSpeed Webserver",
        values: [true, true, true, true],
      },
      {
        label: "PHP Support",
        values: [true, true, true, true],
      },
      {
        label: "Python Support",
        values: [true, true, true, true],
      },
      {
        label: "Node.js Support",
        values: [true, true, true, true],
      },
      {
        label: "Softaculous",
        values: [true, true, true, true],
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
        label: "30-days incremental backup",
        values: [true, true, true, true],
      },
      {
        label: "24/7 Email & Ticket Support",
        values: [true, true, true, true],
      },
      {
        label: "Live Chat Support",
        values: [true, true, true, true],
      },
      {
        label: "Free Migration",
        values: [true, true, true, true],
      },
    ],
  },
];

export const MICROSOFT_LTSC_2024_SECTIONS = [
  {
    id: "core",
    title: "Core Hosting Resources",
    rows: [
      {
        label: "Websites",
        values: ["1 Website", "∞", "∞", "∞"],
        mixedInfinite: [false, true, true, true],
      },
      {
        label: "Subdomains",
        values: ["∞", "∞", "∞", "∞"],
        infinite: true,
      },
      {
        label: "NVMe SSD Storage",
        values: ["∞", "∞", "∞", "∞"],
        infinite: true,
      },

      {
        label: "Databases",
        values: ["3 MySQL", "Unlimited", "Unlimited", "Unlimited"],
        mixedInfinite: [false, true, true, true],
      },
      {
        label: "Email Accounts",
        values: ["5", "10", "Unlimited", "Unlimited"],
        mixedInfinite: [false, false, true, true],
      },
      {
        label: "Individual Mailbox Size",
        values: ["1 GB", "3 GB", "10 GB", "10 GB"],
      },
      {
        label: "Hourly send limit",
        values: ["100", "100", "100", "100"],
      },
    ],
  },
  {
    id: "performance",
    title: "Performance and Technology",
    rows: [
      {
        label: "LVE RAM",
        values: ["1 GB", "2 GB", "3 GB", "4 GB"],
      },
      {
        label: "LVE vCore",
        values: ["2 vCore", "2 vCore", "2 vCore", "2 vCore"],
      },
      {
        label: "I/O usage",
        values: ["10Mb/s", "10Mb/s", "10Mb/s", "10Mb/s"],
      },
      {
        label: "IOPS",
        values: ["1024", "1024", "1024", "1024"],
      },
      {
        label: "Inode Limit",
        values: ["2,00,000", "2,50,000", "3,00,000", "5,00,000"],
      },
      {
        label: "Entry Process",
        values: ["20", "20", "30", "30"],
      },
      {
        label: "LiteSpeed Webserver",
        values: [true, true, true, true],
      },
      {
        label: "PHP Support",
        values: [true, true, true, true],
      },
      {
        label: "Python Support",
        values: [true, true, true, true],
      },
      {
        label: "Node.js Support",
        values: [true, true, true, true],
      },
      {
        label: "Softaculous",
        values: [true, true, true, true],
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
        label: "30-days incremental backup",
        values: [true, true, true, true],
      },
      {
        label: "24/7 Email & Ticket Support",
        values: [true, true, true, true],
      },
      {
        label: "Live Chat Support",
        values: [true, true, true, true],
      },
      {
        label: "Free Migration",
        values: [true, true, true, true],
      },
    ],
  },
];

export const MICROSOFT_DEFENDER_SECTIONS = [
  {
    id: "core",
    title: "Core Hosting Resources",
    rows: [
      {
        label: "Websites",
        values: ["1 Website", "∞"],
        mixedInfinite: [false, true],
      },
      {
        label: "Subdomains",
        values: ["∞", "∞"],
        infinite: true,
      },
      {
        label: "NVMe SSD Storage",
        values: ["∞", "∞"],
        infinite: true,
      },
      {
        label: "Databases",
        values: ["3 MySQL", "Unlimited"],
        mixedInfinite: [false, true],
      },
      {
        label: "Email Accounts",
        values: ["5", "10"],
        mixedInfinite: [false, false],
      },
      {
        label: "Individual Mailbox Size",
        values: ["1 GB", "3 GB"],
      },
      {
        label: "Hourly send limit",
        values: ["100", "100"],
      },
    ],
  },
  {
    id: "performance",
    title: "Performance and Technology",
    rows: [
      {
        label: "LVE RAM",
        values: ["1 GB", "2 GB"],
      },
      {
        label: "LVE vCore",
        values: ["2 vCore", "2 vCore"],
      },
      {
        label: "I/O usage",
        values: ["10Mb/s", "10Mb/s"],
      },
      {
        label: "IOPS",
        values: ["1024", "1024"],
      },
      {
        label: "Inode Limit",
        values: ["2,00,000", "2,50,000"],
      },
      {
        label: "Entry Process",
        values: ["20", "20"],
      },
      {
        label: "LiteSpeed Webserver",
        values: [true, true],
      },
      {
        label: "PHP Support",
        values: [true, true],
      },
      {
        label: "Python Support",
        values: [true, true],
      },
      {
        label: "Node.js Support",
        values: [true, true],
      },
      {
        label: "Softaculous",
        values: [true, true],
      },
    ],
  },
  {
    id: "security_support",
    title: "Security and Support",
    rows: [
      {
        label: "SSL Certificate",
        values: [true, true],
      },
      {
        label: "30-days incremental backup",
        values: [true, true],
      },
      {
        label: "24/7 Email & Ticket Support",
        values: [true, true],
      },
      {
        label: "Live Chat Support",
        values: [true, true],
      },
      {
        label: "Free Migration",
        values: [true, true],
      },
    ],
  },
];

export const MICROSOFT_POWERBI_SECTIONS = [
  {
    id: "core",
    title: "Core Hosting Resources",
    rows: [
      {
        label: "Websites",
        values: ["1 Website", "∞"],
        mixedInfinite: [false, true],
      },
      {
        label: "Subdomains",
        values: ["∞", "∞"],
        infinite: true,
      },
      {
        label: "NVMe SSD Storage",
        values: ["∞", "∞"],
        infinite: true,
      },
      {
        label: "Databases",
        values: ["3 MySQL", "Unlimited"],
        mixedInfinite: [false, true],
      },
      {
        label: "Email Accounts",
        values: ["5", "10"],
        mixedInfinite: [false, false],
      },
      {
        label: "Individual Mailbox Size",
        values: ["1 GB", "3 GB"],
      },
      {
        label: "Hourly send limit",
        values: ["100", "100"],
      },
    ],
  },
  {
    id: "performance",
    title: "Performance and Technology",
    rows: [
      {
        label: "LVE RAM",
        values: ["1 GB", "2 GB"],
      },
      {
        label: "LVE vCore",
        values: ["2 vCore", "2 vCore"],
      },
      {
        label: "I/O usage",
        values: ["10Mb/s", "10Mb/s"],
      },
      {
        label: "IOPS",
        values: ["1024", "1024"],
      },
      {
        label: "Inode Limit",
        values: ["2,00,000", "2,50,000"],
      },
      {
        label: "Entry Process",
        values: ["20", "20"],
      },
      {
        label: "LiteSpeed Webserver",
        values: [true, true],
      },
      {
        label: "PHP Support",
        values: [true, true],
      },
      {
        label: "Python Support",
        values: [true, true],
      },
      {
        label: "Node.js Support",
        values: [true, true],
      },
      {
        label: "Softaculous",
        values: [true, true],
      },
    ],
  },
  {
    id: "security_support",
    title: "Security and Support",
    rows: [
      {
        label: "SSL Certificate",
        values: [true, true],
      },
      {
        label: "30-days incremental backup",
        values: [true, true],
      },
      {
        label: "24/7 Email & Ticket Support",
        values: [true, true],
      },
      {
        label: "Live Chat Support",
        values: [true, true],
      },
      {
        label: "Free Migration",
        values: [true, true],
      },
    ],
  },
];