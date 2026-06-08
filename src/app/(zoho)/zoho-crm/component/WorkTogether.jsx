import React from 'react';
import TabbedFeatureSection from '@/components/reusables/TabbedFeatureSection';

export default function TeamsSection() {
  const features = [
    {
      id: 1,
      tabTitle: "Teamspaces",
      contentTitle: "Dedicated Teamspaces",
      description: "Bring your entire sales cycle from a single, unified database that connects your teams and client information",
      image: "/revamp/zoho/tab.webp",
    },
    {
      id: 2,
      tabTitle: "Zia Module Creation",
      contentTitle: "Zia Module Builder",
      description: "Build custom CRM modules, fields, and workflows instantly by simply describing what you need in plain language.",
      image: "/revamp/zoho/tab.webp",
    },
    {
      id: 3,
      tabTitle: "Zia Custom Design",
      contentTitle: "Zia Custom Design",
      description: "Generate beautiful, personalized sales pages and dashboards automatically using smart AI layout tools.",
      image: "/revamp/zoho/tab.webp",
    },
  ];

  return (
    <div className="container lg:px-0">
      <TabbedFeatureSection
        features={features}
        sectionTitle="Customize Your CRM for Every Team and Workflow"
        sectionSubtitle="Customize your sales database to align with your unique business processes. Build custom CRM modules with AI and create dedicated workspaces for different teams."
        autoplayDuration={5000}
        initialIndex={0}
        bgColor="transparent"
        cardBgColor="transparent"
        cardClassName="border-none shadow-none pt-0! "
        titleClassName="hidden"
        showProgressBar={false}
        showCardTitle={false}
        activeIconColor="#000000"
        inactiveIconColor="#9CA3AF"
        titleColor='text-[#0067FF]!'
        subtitleClassName={"text-[#4B5563]!"}
        cardDescClassName = "text-black! text-center mx-auto"
      />
    </div>
  );
}