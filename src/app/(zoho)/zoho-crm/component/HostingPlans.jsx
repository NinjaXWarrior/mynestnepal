"use client";

import { useMemo, useState } from "react";
import { PlanTabs } from "@/components/pricing/PlansTabs";
import ZohoPlanGrid from "@/components/pricing/ZohoPlanGrid";
import { BillingCycleProvider } from "@/context/BillingCycleContext";
import AdditionalPurchases from "./Additional";

const PLANS = [
  {
    slug: "zoho-crm-standard",
    title: "CRM Standard",
    motto: "Streamline your business with Zoho CRM Standard.",
    features: [
      { feature: "<b>Mass</b> Email" },
      { feature: "<b>Custom</b> Modules" },
      { feature: "<b>Workflows</b> Automation" },
      { feature: "<b>Cadences</b> for Sales Engagement" },
      { feature: "<b>Sales</b> Forecasting" },
      { feature: "<b>Lookup</b> Fields" },
      { feature: "<b>Canvas</b> - CRM Customization" },
      { feature: "<b>Office 365</b> Integration" },
      { feature: "<b>Zoho Marketplace</b> Extensions" },
    ],
  },
  {
    slug: "zoho-crm-professional",
    title: "CRM Professional",
    motto: "Maximize growth and profit with Zoho CRM Professional.",
    features: [
      { feature: "<b>Blueprint</b> - Process Automation" },
      { feature: "<b>CPQ</b> - Configure, Price, Quote" },
      { feature: "<b>SalesSignals</b> - Real-time Alerts" },
      { feature: "<b>Inventory</b> Management" },
      { feature: "<b>Webhooks</b> for Automation" },
      { feature: "<b>Assignment</b> Rules" },
      { feature: "<b>Validation</b> Rules" },
      { feature: "<b>Kiosk Studio</b> for Custom Apps" },
      { feature: "<b>Google Ads</b> Integration" },
    ],
  },
  {
    slug: "zoho-crm-enterprise",
    title: "CRM Enterprise",
    motto: "Boost efficiency and growth with Zoho CRM Enterprise.",
    featured: true,
    features: [
      { feature: "<b>Zia</b> - AI Assistant" },
      { feature: "<b>Territory</b> Management" },
      { feature: "<b>Custom</b> Functions" },
      { feature: "<b>Journey</b> Orchestration" },
      { feature: "<b>Multi-user</b> Portals" },
      { feature: "<b>Page</b> Layouts" },
      { feature: "<b>Client</b> Scripts" },
      { feature: "<b>Approval</b> Process" },
      { feature: "<b>Sandbox</b> - Testing Environment" },
    ],
  },
  {
    slug: "zoho-crm-ultimate",
    title: "CRM Ultimate",
    motto: "Achieve peak potential with Zoho CRM Ultimate.",
    features: [
      { feature: "<b>Enhanced</b> Feature Limits" },
      { feature: "<b>Extended</b> AI Capabilities" },
      { feature: "<b>Advanced</b> Customization" },
      { feature: "<b>Data</b> Preparation" },
      { feature: "<b>Augmented</b> Analytics" },
      { feature: "<b>Data</b> Storytelling" },
      { feature: "<b>Unified</b> Business Insights" },
      { feature: "<b>Advanced</b> Administration" },
      { feature: "<b>Enhanced</b> Security" },
    ],
  },
];

export default function HostingPlans() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = useMemo(() => [
    {
      label: "CRM Plans",
      content: (
        <ZohoPlanGrid
          plans={PLANS}
          storeSlug="zoho-crm"
          className="p-4"
        />
      ),
    },
    {
      label: "Additional Purchase",
      content: <AdditionalPurchases onBack={() => setActiveTab(0)} />,
    },
  ], []);

  return (
    <section className="my-16 container mx-auto" id="plans">
      <div className="text-center max-w-3xl mx-auto mb-4">
        <h2 className="font-bold text-2xl sm:text-4xl md:text-5xl mb-2">
          Choose the Best{" "}
          <span className="bg-[#2267ee] text-transparent bg-clip-text">Zoho CRM</span>{" "}
          for Your Business
        </h2>
        <p className="text-[#424B57] text-sm sm:text-base md:text-lg">
          Find the perfect plan to simplify your sales operations and accelerate deal closures.
        </p>
      </div>
      <BillingCycleProvider>
        <PlanTabs
          tabs={tabs}
          activeIndex={activeTab}
          onActiveIndexChange={setActiveTab}
          className="mt-4"
        />
      </BillingCycleProvider>
    </section>
  );
}
