import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import ComparisonTable1 from "@/components/reusables/ComparisonTable1";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import { ALL_PLANS, BILLING_CONFIGS, COMPARISON_SLUGS, MICROSOFT_LTSC_2024_SECTIONS } from "@/constants/comparisonValues";
import GradientWrapper from "../microsoft-office-365/components/GradientWrapper";
import FAQS from "./components/FAQS";
import NewHero from "./components/NewHero";
import OfficeLTSCSection from "./components/OfficeLTSCSection";
import Plans from "./components/Plans";
import ReusableFAQSection from "./components/ReusableFAQ";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Workspaces from "./components/Workspace";
import { Suspense } from "react";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Office LTSC 2024 in Nepal | Permanent Licenses | Nest Nepal",
  keywords:
    "ltsc, office ltsc, office ltsc nepal login, office offline, microsoft ltsc, office ltsc nepal price, microsoft reseller nest nepal, microsoft reseller in kathmandu, nest nepal microsoft partner, ltsc licensing, office 2024 ltsc, ltsc subscription, office ltsc pricing, office ltsc download, microsoft office working offline, download office 2024 offline, office offline activation, office 365 offline setup, buy microsoft ltsc, microsoft ltsc license, microsoft ltsc for business, enterprise ltsc solution, ltsc for companies, office ltsc 2024 download, office ltsc 2024 product key, office ltsc standard 2024 price, office ltsc professional plus 2021 download, nest nepal microsoft ltsc, nest nepal office subscription, microsoft kathmandu, offline suite",
  description:
    "Get genuine Microsoft Office LTSC 2024 in Nepal. Buy lifetime licenses with zero subscription fees, full offline access, and 24/7 local support.",
  alternates: {
    canonical: "microsoft-office-ltsc/",
  },

  openGraph: {
    title: "Buy Office LTSC 2024 in Nepal | Permanent Licenses | Nest Nepal",
    description:
      "Get genuine Microsoft Office LTSC 2024 in Nepal. Buy lifetime licenses with zero subscription fees, full offline access, and 24/7 local support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "microsoft-office-ltsc/",
  },
};

export default async function page() {
  return (
    <>
      <GradientWrapper gradientUrl="/revamp/microsoft/bg.jpg" gradientClassName="opacity-50!  " >
        <TopHeader />
        <Header />
        <SEOScript />
        <SEOSchema />
        <NewHero />
        <TrustedBy />
        <Plans />
        <ReusableFAQSection />
        {/* <Comparison /> */}
        <Suspense>
        <ComparisonTable1
          // baseMonthlyPrices={{
          //   starter: 400,
          //   growth: 800,
          //   babal: 1400,
          //   ultimate: 2400,
          // }}
          featuredIndex={2}
          planInfo={ALL_PLANS.MICROSOFT_LTSC_2024}
          slugs={COMPARISON_SLUGS["microsoft-ltsc-2024"]}
          sections={MICROSOFT_LTSC_2024_SECTIONS}
          billingOptions={BILLING_CONFIGS["microsoft-ltsc-2024"]}
        />
        </Suspense>
        <OfficeLTSCSection />
        <Workspaces />
        <PeoplesChoice />
        <Why />
        <FAQS />
        <Footer />
      </GradientWrapper>
    </>
  );
}
