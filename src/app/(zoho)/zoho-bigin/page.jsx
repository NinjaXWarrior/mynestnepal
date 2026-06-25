import GradientWrapper from "@/app/(microsoft)/microsoft-office-365/components/GradientWrapper";
import TopHeader from "@/components/TopHeader";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import AllInOne from "./components/AllInOne";
import ZohoComparison from "./components/BiginComparison";
import FAQS from "./components/FAQS";
import FeatureCards from "./components/FeatureCards";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import MeaningfulAiSection from "./components/MeaningfulAiSection";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import WhyLtsc from "./components/ZohoFeatures";
import LightRays from "@/components/reusables/LightRays";
import { Suspense } from "react";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),
  title: " Buy Zoho Bigin in Nepal | Small Business CRM | Nest Nepal",
  keywords:
    "simple crm, zoho bigin in nepal, crm pricing, crm for startups, bigin login, bigin zoho, bigin crm, bigin dashboard, nest nepal zoho services, nest nepal zoho support, zoho alternatives free, zoho bigin crm nepal, zoho bigin pricing nepal, zoho bigin services kathmandu, zoho partner kathmandu, zoho distributor kathmandu, zoho partners, zoho alternatives, zoho mail, zoho workspace, affordable crm for startups in nepal, zoho authorized partner nepal, best crm for nepali businesses, simple mobile crm, simple crm system, zoho authorized partners, zoho consulting partner, best sales crm for startups​, official zoho reseller nepal.",
  description:
    "Simplify your sales pipeline with Zoho Bigin in Nepal. Set up automated workflows, track customer contacts, and close deals faster with 24/7 local support.",
  alternates: {
    canonical: "zoho-bigin/",
  },
  openGraph: {
    title: " Buy Zoho Bigin in Nepal | Small Business CRM | Nest Nepal",
    description:
      "Simplify your sales pipeline with Zoho Bigin in Nepal. Set up automated workflows, track customer contacts, and close deals faster with 24/7 local support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho-bigin/",
  },
};

function page() {
  return (
    <div className="bg-[#F8F9FA]">
      <GradientWrapper
        customGradientStyle={{
          background: "linear-gradient(180deg, #156E4F 0%, #103C46 100%)",
        }}
        gradientUrl=""
        gradientClassName={"opacity-100"}
        whiteOverlay={false}
      >
        <div className="relative z-20">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <LightRays
              raysOrigin="top-left"
              raysColor="#ffffff"
              raysSpeed={1}
              lightSpread={0.8}
              rayLength={1.5}
              followMouse={false}
              className="w-full h-full"
            />
          </div>
          <TopHeader
            bgColor=""
            textColor="#fff"
            wrapperClassName="border-b border-gray-300/5"
          />
          <Header
            desktopNavTextClassName="text-white"
            desktopNavHoverClassName="hover:text-white/80"
          />
          <SEOScript />
          <SEOSchema />
          <Hero />
        </div>
      </GradientWrapper>
      <div className="my-4">
        <TrustedBy />
        <HostingPlans />
      </div>
      <WhyLtsc />
      <AllInOne />
      <Suspense>

      <ZohoComparison />
      </Suspense>
      <FeatureCards />
      <MeaningfulAiSection />
      <PeoplesChoice padding="py-16" bgImage="/revamp/zoho/trustedbg.svg" />
      <Why />
      <FAQS />

    </div>);
}

export default page;
