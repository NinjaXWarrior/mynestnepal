import dynamic from "next/dynamic";
import GradientWrapper from "@/app/(microsoft)/microsoft-office-365/components/GradientWrapper";
import TrustedBy from "@/components/home/TrustedBy";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import { Suspense } from "react";
import Hero from "./components/Hero";
import HostingPlans from "./components/Plans";
import ZoomServicesSection from "./components/ZoomFeatures";

const FeatureFAQ = dynamic(() => import("./components/FeatureFAQ"));
const ZoomComparison = dynamic(() => import("./components/ZoomComparison"));
const ZoomMate = dynamic(() => import("./components/ZoomMate"));
const WorkspaceFeatures = dynamic(() => import("./components/WorkspaceFeature"));
const ZoomServicesSlider = dynamic(() => import("./components/ZoomServicesSlider"));
const PeoplesChoice = dynamic(() => import("@/components/home/PeoplesChoice"));
const FAQS = dynamic(() => import("./components/FAQS"));

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),
  title: "Buy Zoom Pro License in Nepal | Secure Video Meetings ",
  keywords: "",
  description:
    "Get a Zoom License in Nepal. Buy Pro, Business, or Large Meeting plans with professional enterprise tools and 24/7 local support.",
  alternates: {
    canonical: "zoom/",
  },
  openGraph: {
    title: "Buy Zoom Pro License in Nepal | Secure Video Meetings ",
    description:
      "Get a Zoom License in Nepal. Buy Pro, Business, or Large Meeting plans with professional enterprise tools and 24/7 local support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoom/",
  },
};

export default function Page() {
  return (
    <div className="max-w-screen overflow-hidden">
      <GradientWrapper
        gradientUrl={null}
        customGradientStyle={{
          background: `linear-gradient(0deg, #FFFFFF 0%, rgba(255, 255, 255, 0) 20%),
                    radial-gradient(61.69% 61.69% at 50% 100%, #FFFFFF 0%, rgba(11, 92, 255, 0) 100%),
                    radial-gradient(101.75% 101.75% at 50% 79.94%, #0B5CFF 0%, rgba(11, 92, 255, 0) 100%),
                    linear-gradient(0deg, #00010C, #00010C)`,
          minHeight: "",
        }}
        gradientClassName="opacity-100"
        whiteOverlay={false}
      >
        <TopHeader bgColor="" textColor="#fff" wrapperClassName="border-b border-gray-300/5" />
        <Header
          desktopNavTextClassName="text-white"
          desktopNavHoverClassName="hover:text-white/80"
        />
        <Hero />
      </GradientWrapper>
      <TrustedBy showBorder={false} bgColor="bg-[#F8F9FA]" />
      <Suspense fallback={<div>Loading Plans...</div>}>
        <HostingPlans />
      </Suspense>
      <FeatureFAQ />
      <ZoomServicesSection />
      <GradientWrapper
        gradientUrl="https://res.cloudinary.com/dltfmxs9j/image/upload/v1782041560/Image_u2whz1.png"
        gradientClassName="opacity-100"
        whiteOverlay={false}
      >
        <Suspense>
          <ZoomComparison />
        </Suspense>
        <ZoomMate />
        <WorkspaceFeatures />
      </GradientWrapper>
      <GradientWrapper
        gradientUrl="https://res.cloudinary.com/dltfmxs9j/image/upload/v1782041560/Image_u2whz1.png"
        gradientClassName="opacity-100 object-right"
        whiteOverlay={false}
      >
        <ZoomServicesSlider />
        <PeoplesChoice />
        <Why />
      </GradientWrapper>
      <FAQS />
    </div>
  );
}
