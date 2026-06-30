"use client";

import { useMemo, useState } from "react";
import { PlanTabs } from "@/components/pricing/PlansTabs";
import ZohoPlanGrid from "@/components/pricing/ZohoPlanGrid";
import { BillingCycleProvider } from "@/context/BillingCycleContext";
import AdditionalPurchases from "../../zoho-crm/component/Additional";

const PLANS = [
  {
    slug: "bigin-crm-express",
    title: "Bigin Express",
    motto: "Affordable CRM solution for small teams and growing businesses.",
    features: [
      { feature: "<b>3</b> Team Pipelines" },
      { feature: "<b>50,000</b> Records" },
      { feature: "<b>Email & WhatsApp Business</b> Integration" },
      { feature: "<b>30</b> Automations" },
      { feature: "<b>Mass Emails</b> with Email Insights" },
      { feature: "<b>No-code Forms</b> for Contacts & Pipelines" },
      { feature: "<b>Customizable Dashboards</b> with Charts and KPIs" },
      { feature: "<b>10 Custom Fields</b> per Module" },
      { feature: "<b>Zoho Books, Invoice,</b> and <b>Zoho Meeting</b> Integration" },
      { feature: "<b>Google Workspace, Microsoft 365, Teams, Zoom Meeting, Mailchimp</b> and <b>X</b> Integration" },
      { feature: "<b>Facebook, Instagram, LinkedIn, TikTok</b> Leads Ads Integration" },
    ],
  },
  {
    slug: "bigin-crm-premier",
    title: "Bigin Premier",
    motto: "Advanced CRM solution for scaling businesses with automation and customization.",
    featured: true,
    features: [
      { feature: "<b>5</b> Team Pipelines" },
      { feature: "<b>100,000</b> Records" },
      { feature: "<b>Advanced Field Types</b>" },
      { feature: "<b>50</b> Advanced Automations" },
      { feature: "<b>Payment Links</b>" },
      { feature: "<b>Stage Transition Rules</b>" },
      { feature: "<b>Global Selling</b> with Multiple Currencies" },
      { feature: "<b>Customizable Dashboards</b> - Target Meter" },
      { feature: "<b>25 Custom Fields</b> per Module" },
      { feature: "<b>Cleanup Duplicates</b>" },
    ],
  },
  {
    slug: "bigin-360",
    title: "Bigin 360",
    motto: "Enterprise-grade CRM with premium features for large teams and high-volume operations.",
    features: [
      { feature: "<b>15</b> Team Pipelines" },
      { feature: "<b>1 Million</b> Records" },
      { feature: "<b>Email-In</b> pre-installed with <b>5 aliases</b>" },
      { feature: "<b>100</b> Advanced Automation Rules" },
      { feature: "<b>File Cabinet</b> pre-installed with <b>5 GB</b> storage" },
      { feature: "<b>50 Custom Fields</b> per Module" },
      { feature: "<b>1000 Mass Mails</b> per Day" },
      { feature: "<b>Highest Limits</b> for Features" },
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
          storeSlug="bigin-crm"
          activeBtn="bg-[#103C46]"
          inActiveBtn="text-[#103C46]! border-gray-300"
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
    <section className="py-16 bg-[#F8F9FA]" id="plans">
      <BillingCycleProvider>
        <div className="container lg:px-0!">
          <div className="mx-auto flex flex-col gap-4 items-center pb-10 md:pb-0">
            <h2
              className="text-center font-bold leading-11 text-[22px] sm:text-4xl md:text-5xl mb-0"
              id="plans"
            >
              Choose the Best Zoho Bigin Plan for Your Business
            </h2>
            <p className="text-center text-[#393939] font-normal text-sm sm:text-lg max-w-175">
              Select a plan to simplify pipelines and accelerate business growth.
            </p>
          </div>
          <div className="mx-auto">
            <PlanTabs
              billingToggleClassName="bg-[#103C46]"
              tabsClassName="bg-[#103C46]"
              tabs={tabs}
              activeIndex={activeTab}
              onActiveIndexChange={setActiveTab}
              className="mt-4"
            />
          </div>
        </div>
      </BillingCycleProvider>
    </section>
  );
}
