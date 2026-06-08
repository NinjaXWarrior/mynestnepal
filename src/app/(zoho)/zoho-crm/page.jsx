import TrustedBy from "@/components/home/TrustedBy";
import Footer from "@/components/layout/footer";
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
import TeamsSection from "./component/WorkTogether";
import ZiaAgentsSection from "./component/ZiaAgents";
import GradientWrapper from "@/app/(microsoft)/microsoft-office-365/components/GradientWrapper";
import TabbedFeatureSection from "@/components/reusables/TabbedFeatureSection";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Zoho CRM in Nepal | Authorized Zoho Partner",
  keywords:
    "zoho crm, nest nepal crm, zoho, zoho crm plus​, zoho mail, buy zoho crm, crm software, zoho crm partner, zoho crm reseller, zoho authorized partner, zoho crm pricing nepal, zoho crm subscription plans in nepal, zoho services in nepal, zoho reseller in kathmandu, zoho crm login​, zoho crm administrator​, zoho crm support, workflow automation, process management system, zoho subscriptions, customer relationship management system, customer queue management system, lead management system features​, workflow automation platform, business process management system, integrated marketing communication tools, dynamics crm integration tools, zoho mail support, zoho mail alternatives​, zoho mail pricing, nest nepal zoho support, local zoho support in nepal.",
  description:
    "Looking for a CRM that will seamlessly automate your business? Get Nest Nepal's Zoho CRM Solution today at an affordable price.",
  alternates: {
    canonical: "zoho-crm/",
  },

  openGraph: {
    title: "Buy Zoho CRM in Nepal | Authorized Zoho Partner",
    description:
      "Looking for a CRM that will seamlessly automate your business? Get Nest Nepal's Zoho CRM Solution today at an affordable price.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho-crm/",
  },
};

function page() {
  return (
    <main className="bg-[#FFF2E0]">
      <BillingCycleProvider initialCycle="annually">
        <GradientWrapper gradientUrl="/revamp/zoho/zoho-crm-hero-bg.webp" gradientClassName="opacity-100 " whiteOverlay={false} >
        <TopHeader />
        <Header />
        <SEOScript />
        <SEOSchema />
        <Hero />
        </GradientWrapper>
        <TrustedBy bgColor="bg-[#FFF2E0] pt-10"/>
        <HostingPlans />
        <TeamsSection/>
        <Features />
        <Comparision />
        <ZiaAgentsSection />
        <FullDegree />|
        <FeatureFAQ/>
        <Why />
        <FAQS />
        <Footer />
      </BillingCycleProvider>
    </main>
  );
}

export default page;
