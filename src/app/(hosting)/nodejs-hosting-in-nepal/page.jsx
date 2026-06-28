import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import HostingGrid from "./components/GridSection";
import Comparision from "./components/Comparison";
import DataCenter from "./components/DataCenter";
import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import NewHero from "./components/NewHero";
import NewTailored from "./components/NewTailored";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import { Suspense } from "react";
import CoreFeautures from "./components/CoreFeautures";
import TopHeader from "@/components/TopHeader";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Node.js Hosting in Nepal - Fast, Scalable & Secure | Nest Nepal",
  keyword:
    "Node.js hosting in Nepal, web hosting, server hosting, Node.js web applications, Express.js hosting in Nepal, Express.js web hosting, Express.js host, MERN stack, full-stack development, Node.js hosting plans, Node.js hosting providers, reliable hosting, fast hosting, affordable hosting",
  description:
    "Launch and scale Node.js applications with reputable hosting in Nepal. Support for Express, NestJS & real-time apps with NVMe SSD and 24/7 local support.",
  alternates: {
    canonical: "nodejs-hosting-in-nepal/",
  },

  openGraph: {
    title: "Node.js Hosting in Nepal - Fast, Scalable & Secure | Nest Nepal",
    description:
      "Launch and scale Node.js applications with reputable hosting in Nepal. Support for Express, NestJS & real-time apps with NVMe SSD and 24/7 local support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "nodejs-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
      <TopHeader />
      <Header />
      <SEOScript />
      <SEOSchema />
      <NewHero />
      <TrustedBy />
      <HostingPlans />
      <CoreFeautures />
      <Suspense>
        <Comparision />
      </Suspense>
      <NewTailored />
      <DataCenter />
      <HostingGrid />
      <PeoplesChoice showStats={true} trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why />
      <FAQS />

    </>
  );
}
