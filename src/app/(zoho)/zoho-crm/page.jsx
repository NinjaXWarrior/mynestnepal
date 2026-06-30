import GradientWrapper from "@/app/(microsoft)/microsoft-office-365/components/GradientWrapper";
import TrustedBy from "@/components/home/TrustedBy";

import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import { BillingCycleProvider } from "@/context/BillingCycleContext";
import FullDegree from "./component/360Degree";
import Comparision from "./component/Comparison";
import FAQS from "./component/FAQS";
import FeatureFAQ from "./component/FeatureFAQ";
import Features from "./component/Features";
import Hero from "./component/Hero";
import HostingPlans from "./component/HostingPlans";
import SEOSchema from "./component/SEOSchema";
import SEOScript from "./component/SEOScript";
import TeamCollaboration from "./component/TeamCollaboration";
import ZiaAgentsSection from "./component/ZiaAgents";
import AppIntegrations from "./component/AppIntegrations";
import { Suspense } from "react";
import PeoplesChoice from "@/components/home/PeoplesChoice";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: " Zoho CRM in Nepal | Manage Sales & Leads | Nest Nepal",
  keywords:
    "Zoho Crm in nepal, zoho crm, nest nepal crm, zoho, zoho crm plus​, zoho mail, buy zoho crm, crm software, zoho crm partner, zoho crm reseller, zoho authorized partner, zoho crm pricing nepal, zoho crm subscription plans in nepal, zoho services in nepal, zoho reseller in kathmandu, zoho crm login​, zoho crm administrator​, zoho crm support, workflow automation, process management system, zoho subscriptions, customer relationship management system, customer queue management system, lead management system features​, workflow automation platform, business process management system, integrated marketing communication tools, dynamics crm integration tools, zoho mail support, zoho mail alternatives​, zoho mail pricing, nest nepal zoho support, local zoho support in nepal.",
  description:
    "Enhance your sales process with Zoho CRM in Nepal. Set up automated workflows, track leads, and close deals faster with 24/7 local support at Nest Nepal.",
  alternates: {
    canonical: "zoho-crm/",
  },

  openGraph: {
  title: " Zoho CRM in Nepal | Manage Sales & Leads | Nest Nepal",
   description:
    "Enhance your sales process with Zoho CRM in Nepal. Set up automated workflows, track leads, and close deals faster with 24/7 local support at Nest Nepal.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho-crm/",
  },
};

function page() {
  return (
    <div className="bg-[#FFF2E0]">
      <BillingCycleProvider initialCycle="annually">
        <GradientWrapper gradientUrl="/revamp/zoho/zoho-crm-hero-bg.webp" gradientClassName="opacity-100 " whiteOverlay={false} >
        <TopHeader />
        <Header />
        <SEOScript />
        <SEOSchema />
        <Hero />
        </GradientWrapper>
        <TrustedBy showBorder={false} bgColor="bg-[#FFF2E0] "/>
        <HostingPlans />
        <TeamCollaboration />
        <Features />
        <Suspense>
        <Comparision />
        </Suspense>
        <ZiaAgentsSection />
        <AppIntegrations />
        <FullDegree />|
        <FeatureFAQ/>
        <PeoplesChoice showStats={true} statsColor="text-[#1B1B1B]"/>
        <Why />
        <FAQS />
      </BillingCycleProvider>
   </div>  );
}

export default page;
