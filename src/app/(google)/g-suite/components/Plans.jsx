"use client";

import ReusablePricing from "@/components/pricing/ReusablePricing";

const GSUITE_BASE = "https://myaccount.nestwebhost.com/index.php?rp=/store/gsuite";
const GSUITE_PROMO = "GOOGLENEW";

const gsuitePlans = [
  {
    slug: "gsuite-business-starter",
    name: "Business Starter",
    motto: "Look professional with a personalised email",
    features: [
      "<strong>30GB Pooled</strong> Storage per user",
      "Secured & Personalized Gmail",
      "Always in Track with Schedule",
      "HD Video Calls <strong>(100 Users)</strong>",
      "Group Chat with Google Chat",
      "Documents with Google Docs",
      "Data Insights with Google Sheets",
      "Present with Google Slides",
      "Surveys, To-dos and Many More",
      "<strong>Basic</strong> Security & Admin Control",
      "<strong>Standard</strong> Endpoint Management",
      "<s>Smart Search with Workspace</s>",
      "<s>Vault for eDiscovery</s>",
      "<s>Backup options for Drive and Gmail</s>",
    ],
  },
  {
    slug: "gsuite-business-standard",
    name: "Business Standard",
    motto: "Get all the tools your team needs to collaborate",
    features: [
      "<strong>2TB Pooled</strong> Storage per user",
      "Secured & Personalized Gmail",
      "Always in Track with Schedule",
      "HD Video Calls with record <strong>(150 Users)</strong>",
      "Group Chat with Google Chat",
      "Documents with Google Docs",
      "Data Insights with Google Sheets",
      "Present with Google Slides",
      "Surveys, To-dos and Many More",
      "<strong>Standard</strong> Security & Admin Control",
      "<strong>Standard</strong> Endpoint Management",
      "Smart Search with Workspace",
      "<s>Vault for eDiscovery</s>",
      "<s>Backup options for Drive and Gmail</s>",
    ],
  },
  {
    slug: "gsuite-business-plus",
    name: "Business Plus",
    motto: "Get the right set of tools for your growing business",
    features: [
      "<strong>5TB Pooled</strong> Storage per user",
      "Secured & Personalized Gmail",
      "Always in Track with Schedule",
      "HD Video Calls with recording & attendance tracking <strong>(250 Users)</strong>",
      "Group Chat with Google Chat",
      "Documents with Google Docs",
      "Data Insights with Google Sheets",
      "Present with Google Slides",
      "Surveys, To-dos and Many More",
      "<strong>Enhanced</strong> Security & Admin Control",
      "<strong>Advanced</strong> Endpoint Management",
      "Smart Search with Workspace",
      "Vault for eDiscovery",
      "<s>Backup options for Drive and Gmail</s>",
    ],
  },
  {
    slug: "gsuite-enterprise",
    name: "Enterprise",
    motto: "Use intelligent, cloud-based apps to collaborate",
    features: [
      "<strong>5TB+ Pooled</strong> Storage per user",
      "Secured & Personalized Gmail",
      "Always in Track with Schedule",
      "HD Video Calls with recording, attendance tracking & live streaming <strong>(250/500 Users)</strong>",
      "Group Chat with Google Chat",
      "Documents with Google Docs",
      "Data Insights with Google Sheets",
      "Present with Google Slides",
      "Surveys, To-dos and Many More",
      "<strong>Advanced</strong> Security & Admin Control",
      "<strong>Enterprise</strong> Endpoint Management",
      "Smart Search with Workspace",
      "Vault for eDiscovery",
      "Backup options for Drive and Gmail",
    ],
  },
];

function Plans() {
  return (
    <ReusablePricing
      title="Choose the Best Google Workspace Plan"
      titleHighlight="Google Workspace"
      subtitle="Compare Google Workspace pricing in Nepal and choose the right plan for your business needs."
      plans={gsuitePlans}
      featuredPlanSlug="gsuite-business-plus"
      featuredCardClassName="border-[4px]! border-[#1A73E8] rounded-2xl"
      defaultBillingCycle="annually"
      // activeOffer={GSUITE_PROMO}
      refFrom={GSUITE_PROMO}
      featuresTitle="All plans billed annually"
      currencyLabel="All Price in NPR"
      getBuyLink={(slug, billingCycle) => {
        if (slug === "gsuite-enterprise") {
          return "https://myaccount.nestwebhost.com/submitticket.php?step=2&deptid=2";
        }
        return `${GSUITE_BASE}/${slug}&billingcycle=${billingCycle}&promocode=${GSUITE_PROMO}`;
      }}
    />
  );
}

export default Plans;
