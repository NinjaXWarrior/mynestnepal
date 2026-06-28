import FAQS from "@/components/home/FAQS";
import TailoredSolutions from "@/components/home/NewTailoredSolutions";
import Ratings from "@/components/home/Ratings";
import Comparison from "./components/Comparison";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";

import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import { Suspense } from "react";
import DataCenter from "./components/DataCenter";
import HostingGrid from "./components/GridSection";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import WhyWork from "@/components/home/CoreFeaturesSection";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Web Hosting Services in Nepal - Secure & Reliable | Nest Nepal",
  keywords:
    "web hosting in nepal, hosting in nepal, shared hosting in nepal, students hub hosting, developers hub hosting, corporate hub hosting, nest nepal hosting, cloud hosting, web host nepal, web hosting nepal, cheapest hosting in nepal, cheap hosting",
  description:
    "Get reliable web hosting services in Nepal with fast NVMe storage, free SSL certificates, daily backups, and 24/7 local support. ",
  alternates: {
    canonical: "web-hosting/",
  },

  openGraph: {
    title: "Web Hosting Services in Nepal - Secure & Reliable | Nest Nepal",
    description:
      "Get reliable web hosting services in Nepal with fast NVMe storage, free SSL certificates, daily backups, and 24/7 local support. ",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "web-hosting/",
  },
};

const page = () => {
  return (
    <div className="">
      <TopHeader />
      <Header />
      <SEOSchema />
      <SEOScript />
      <Hero />
      <TrustedBy />
      <Ratings />
      <HostingPlans />
      <WhyWork />
      <Suspense>
        <Comparison />
      </Suspense>
      <TailoredSolutions showViewToggle={false} />
      <DataCenter />
      <HostingGrid />
      <PeoplesChoice showStats={true} trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why />
      <FAQS />
    </div>);
};

export default page;
