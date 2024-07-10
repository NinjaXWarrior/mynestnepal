import React from "react";
import Hero from "./components/Hero";
import WhyIsItBest from "./components/WhyIsItBest";
import PaidToAfiliates from "./components/PaidToAfiliates";
import HowWorks from "./components/HowWorks";
import WeTakeCare from "./components/WeTakeCare";
import ItConverts from "./components/ItConverts";
import FreeTemplates from "./components/FreeTemplates";
import NoLimits from "./components/NoLimits";
import WeNeverCompromise from "./components/WeNeverCompromise";
import FAQS from "./components/FAQS";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "#1 Best Affiliate Program in Nepal | Nest Nepal Affiliates",
  keywords:
    "referral program nest nepal, web hosting nepal, hosting in nepal, nepal hosting, nest nepal refer, referral program in nepal",
  description:
    "Refer visitors to Nest Nepal and earn up to रु.7,250 for each qualified sign-up. The Affiliate Program helps Nepali Creator to make an easy income.",
  alternates: {
    canonical: "affiliates/",
  },

  openGraph: {
    title: "#1 Best Affiliate Program in Nepal | Nest Nepal Affiliates",
    description:
      "Refer visitors to Nest Nepal and earn up to रु.7,250 for each qualified sign-up. The Affiliate Program helps Nepali Creator to make an easy income.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "affiliates/",
  },
};

function page() {
  return (
    <>
      <Header />
      <Hero />
      <WhyIsItBest />
      <PaidToAfiliates />
      <HowWorks />
      <WeTakeCare />
      <ItConverts />
      <FreeTemplates />
      <NoLimits />
      <WeNeverCompromise />
      <FAQS />
      <Footer />
    </>
  );
}

export default page;
