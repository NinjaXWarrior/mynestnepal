import FAQS from "@/components/home/FAQS";
import Ratings from "@/components/home/Ratings";
import Comparison from "./components/Comparison";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";

import TailoredSolutions from "@/components/home/NewTailoredSolutions";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import DataCenter from "./components/DataCenter";
import WebHosting from "./components/FeaturedApps";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import { Suspense } from "react";
import TrustedBy from "@/components/home/TrustedBy";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Unlimited Web Hosting in Nepal | Cloud Hosting & Servers",
  keywords:
    "web hosting in nepal, hosting in nepal, shared hosting in nepal, students hub hosting, developers hub hosting, corporate hub hosting, nest nepal hosting, cloud hosting, web host nepal, web hosting nepal, cheapest hosting in nepal, cheap hosting",
  description:
    "Buy best unlimited web hosting in Nepal with free Domain, SSL, cPanel, unlimited Space and bandwidth. 24x7 support, money back and 99.95% uptime guarantee.",
  alternates: {
    canonical: "web-hosting/",
  },

  openGraph: {
    title: "Buy Unlimited Web Hosting in Nepal | Cloud Hosting & Servers",
    description:
      "Buy best unlimited web hosting in Nepal with free Domain, SSL, cPanel, unlimited Space and bandwidth. 24x7 support, money back and 99.95% uptime guarantee.",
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
      <Ratings  />
      <HostingPlans />
      <TailoredSolutions showViewToggle={false}/>
      {/* <Testimonials /> */}
      {/* <CustomizedSolution /> */}
      <Suspense>

      <Comparison />
      </Suspense>
      <DataCenter />
      <WebHosting/>
      <PeoplesChoice trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why />
      <FAQS />
      
   </div>  );
};

export default page;
