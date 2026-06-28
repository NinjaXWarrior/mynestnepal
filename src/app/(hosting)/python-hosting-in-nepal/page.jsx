import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import TopHeader from "@/components/TopHeader";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import Ratings from "@/components/home/Ratings";
import TrustedBy from "@/components/home/TrustedBy";
import Header from "@/components/layout/header/Header";
import HostingGrid from "./components/GridSection";
import Comparision from "./components/Comparison";
import DataCenter from "./components/DataCenter";
import TailoredSolutions from "./components/NewTailoredSolutions";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import { Suspense } from "react";
import CoreFeautures from "./components/CoreFeautures";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: " Python Hosting in Nepal - Fast, Secure & Scalable | Nest Nepal",
  keywords:
    "Python hosting in Nepal, web hosting, server hosting, Python web applications, Django Hosting in Nepal, Django web hosting, Django host, Flask, WSGI, Python hosting plans, Python hosting providers, reliable hosting, fast hosting, affordable hosting",
  description:
    "Get fast and secure Python hosting in Nepal with NVMe SSD, free SSL, and 24/7 local support. Launch Django, Flask, and Python apps with ease.",
  alternates: {
    canonical: "python-hosting-in-nepal/",
  },

  openGraph: {
    title: "Python Hosting in Nepal - Fast, Secure & Scalable | Nest Nepal",
    description:
      "Get fast and secure Python hosting in Nepal with NVMe SSD, free SSL, and 24/7 local support. Launch Django, Flask, and Python apps with ease.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "python-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
    <TopHeader/>
      <Header />
      <SEOSchema />
      <SEOScript />
      <Hero />
      <TrustedBy />
      <Ratings />
      <HostingPlans />
      <CoreFeautures />
      <Suspense>
      <Comparision />
      </Suspense>      
      <TailoredSolutions/>
      <DataCenter />
      <HostingGrid/>
      <PeoplesChoice showStats={true} trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why />
      <FAQS />
    </>
  );
}
