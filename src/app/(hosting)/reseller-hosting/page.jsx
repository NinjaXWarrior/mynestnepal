import Header from "@/components/layout/header/Header";
import Comparision from "./components/Comparison";
import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";

import PeoplesChoice from "@/components/home/PeoplesChoice";
import Ratings from "@/components/home/Ratings";
import TrustedBy from "@/components/home/TrustedBy";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import DataCenter from "./components/DataCenter";
import HostingGrid from "./components/GridSection";
import TailoredSolutions from "./components/NewTailoredSolutions";
import NextHero from "./components/NextHero";
import { Suspense } from "react";
import CoreFeautures from "./components/CoreFeautures";
// import WebHostingBenefit from "@/components/reusables/WebHostingBenefit";
export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Reseller Hosting in Nepal | cPanel Reseller | Nest Nepal ",
  keywords:
    "reseller hosting nepal, whm cpanel, reseller hosting in nepal, cloud reseller hosting, reseller web hosting",
  description:
    "Get the best reseller hosting in Nepal with multiple cPanel accounts, NVMe SSD storage, white-label WHM, a free domain, and 24/7 local support.",
  alternates: {
    canonical: "reseller-hosting/",
  },

  openGraph: {
    title: "Buy Reseller Hosting in Nepal | cPanel Reseller | Nest Nepal",
    description:
      "Get the best reseller hosting in Nepal with multiple cPanel accounts, NVMe SSD storage, white-label WHM, a free domain, and 24/7 local support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "reseller-hosting/",
  },
};

export default async function page() {
  return (
    <>
    <TopHeader/>
      <Header />
      <SEOScript />
      <SEOSchema />
      <NextHero />
      <TrustedBy />
      <Ratings />
      <Suspense>
      <HostingPlans />
      </Suspense>
      <CoreFeautures />
      <Suspense>
      <Comparision />
      </Suspense>    
      <TailoredSolutions/>
        <DataCenter />
      <HostingGrid />
      <PeoplesChoice showStats={true} trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why />
      <FAQS />

    </>
  );
}
