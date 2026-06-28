"use client";

import ReusablePricing from "@/components/pricing/ReusablePricing";

const LTSC_BASE = "https://myaccount.nestwebhost.com/store/office-ltsc";
const M365_BASE = "https://myaccount.nestwebhost.com/store/microsoft-office-365";

const appsGrid = (apps) =>
  `<div class="grid grid-cols-2 gap-3 mt-1">${apps
    .map(
      ([src, label]) =>
        `<div class="flex items-center gap-2"><img src="${src}" width="20" height="20" alt="${label}" class="shrink-0" /><span>${label}</span></div>`
    )
    .join("")}</div>`;

const commonApps = [
  ["/images/optimized/microsoft-ltsc/pi5.png", "MS Word"],
  ["/images/optimized/microsoft-ltsc/pi6.png", "MS Excel"],
  ["/images/optimized/microsoft-ltsc/pi7.png", "MS PowerPoint"],
  ["/images/optimized/microsoft-ltsc/pi2.webp", "MS Outlook"],
  ["/images/optimized/microsoft-ltsc/pi18.png", "MS OneNote"],
];

const officeLtscPlans = [
  {
    slug: "office-ltsc-standard-for-mac-2024",
    name: "Office LTSC Standard for Mac 2024",
    motto: "Boost Your Productivity with Office LTSC Standard For Mac",
    features: [
      "<b>Classic 2024 Versions</b> of Word, Excel, PowerPoint, and Outlook installed on one PC",
      "<b>Administrator</b> Volume Activation",
      `<span class="block w-full border-t border-gray-200 my-1 pointer-events-none"></span>`,
      `<span class="bg-[#BBFFAA] px-1 rounded font-semibold">Applications Included:</span>`,
      appsGrid(commonApps),
    ],
  },
  {
    slug: "office-ltsc-standard-2024",
    name: "Office LTSC Standard 2024",
    motto: "Elevate Your Workflow with Office LTSC Standard for Windows 2024",
    features: [
      "<b>Classic 2024 Versions</b> of Word, Excel, PowerPoint, and Outlook installed on one PC",
      "<b>Administrator</b> Group Policy and Volume Activation",
      "<b>Terminal Services</b> for Remote Computers and Virtual Machines",
      "<b>App</b> Telemetry",
      "<b>Windows Rights Management Services</b> for Windows Server",
      `<span class="block w-full border-t border-gray-200 my-1 pointer-events-none"></span>`,
      `<span class="bg-[#BBFFAA] px-1 rounded font-semibold">Applications Included:</span>`,
      appsGrid(commonApps),
    ],
  },
  {
    slug: "office-ltsc-professional-plus-2024",
    name: "Office LTSC Professional Plus 2024",
    motto: "Enhance Your Efficiency with Office LTSC Professional Plus 2024",
    features: [
      "<b>Classic 2024 Versions</b> of Word, Excel, PowerPoint, and Outlook installed on one PC",
      "<b>Administrator</b> Group Policy and Volume Activation",
      "<b>Terminal Services</b> for Remote Computers and Virtual Machines",
      "<b>App</b> Telemetry",
      "<b>Windows Rights Management Services</b> for Windows Server",
      `<span class="block w-full border-t border-gray-200 my-1 pointer-events-none"></span>`,
      `<span class="bg-[#BBFFAA] px-1 rounded font-semibold">Microsoft Access (PC only)</span>`,
      `<span class="bg-[#BBFFAA] px-1 rounded font-semibold">Applications Included:</span>`,
      appsGrid([
        ...commonApps,
        ["/images/optimized/microsoft-ltsc/pi12.png", "MS Access (PC Only)"],
      ]),
    ],
  },
  {
    slug: "apps-for-business",
    name: "Apps for business",
    motto: "Transform Your Business with 365 Apps for Business",
    features: [
      "<b>1 TB</b> Cloud Storage",
      "No dedicated email or calendar services included",
      "Full Desktop and Online Versions of MS Word",
      "Full Desktop and Online Versions of MS Excel",
      "Full Desktop and Online Versions of MS PowerPoint",
      "Full Desktop and Online Versions of MS OneNote",
      "<b>Basic</b> Admin Control",
      "<b>Advanced</b> Device Management (Optional Addon)",
      "<b>Advanced</b> Data Encryption (Optional Addon)",
      "Advanced Threat Protection (Optional Addon)",
      "Identity and Access Management (Optional Addon)",
      "Intelligent Security Management",
    ],
  },
];

function Plans() {
  return (
    <ReusablePricing
      title="Choose the Best Office LTSC 2024 Plan for Your Business"
      titleHighlight="Office LTSC 2024"
      subtitle="Simplify your software planning and operations with stable, lifetime office licenses."
      plans={officeLtscPlans}
      featuredPlanSlug="office-ltsc-professional-plus-2024"
      featuredCardClassName="border-[4px]! border-[#1A73E8] rounded-2xl"
      defaultBillingCycle="monthly"
      featuresTitle="All plans billed annually"
      currencyLabel="All Price in NPR"
      disclaimer="Business Basic, Business Standard, and Business Premium plans can be purchased for a maximum of 300 users. There is no minimum or maximum user limit for Enterprise plans. Microsoft 365 customers may have access to additional features for a limited promotional period."
      getBuyLink={(slug) =>
        slug === "apps-for-business"
          ? `${M365_BASE}/${slug}`
          : `${LTSC_BASE}/${slug}`
      }
    />
  );
}

export default Plans;
