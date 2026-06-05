import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import NewHero from "./components/NewHero";
import Plans from "./components/Plans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";

import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import TopHeader from "@/components/TopHeader";
import GradientWrapper from "../microsoft-office-365/components/GradientWrapper";
import OfficeLTSCSection from "./components/OfficeLTSCSection";
import Workspaces from "./components/Workspace";
import ReusableFAQSection from "./components/ReusableFAQ";
import Comparison from "./components/ComparisonSection";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Office LTSC Licensing in Nepal - Lifetime Microsoft Access",
  keywords:
    "ltsc, office ltsc, office ltsc nepal login, office offline, microsoft ltsc, office ltsc nepal price, microsoft reseller nest nepal, microsoft reseller in kathmandu, nest nepal microsoft partner, ltsc licensing, office 2024 ltsc, ltsc subscription, office ltsc pricing, office ltsc download, microsoft office working offline, download office 2024 offline, office offline activation, office 365 offline setup, buy microsoft ltsc, microsoft ltsc license, microsoft ltsc for business, enterprise ltsc solution, ltsc for companies, office ltsc 2024 download, office ltsc 2024 product key, office ltsc standard 2024 price, office ltsc professional plus 2021 download, nest nepal microsoft ltsc, nest nepal office subscription, microsoft kathmandu, offline suite",
  description:
    "Upgrade your business with Office LTSC! Find the best pricing, subscription plans, and local support at Nest Nepal—your trusted Microsoft partner in Nepal!",
  alternates: {
    canonical: "microsoft-office-ltsc/",
  },

  openGraph: {
    title: "Office LTSC Licensing in Nepal - Lifetime Microsoft Access",
    description:
      "Upgrade your business with Office LTSC! Find the best pricing, subscription plans, and local support at Nest Nepal—your trusted Microsoft partner in Nepal!",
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
        <Comparison/>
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
