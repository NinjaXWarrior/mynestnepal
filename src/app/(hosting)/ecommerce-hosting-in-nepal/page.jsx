import PeoplesChoice from "@/components/home/PeoplesChoice";
import Ratings from "@/components/home/Ratings";
import TrustedBy from "@/components/home/TrustedBy";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import Comparision from "./components/Comparison";
import DataCenter from "./components/DataCenter";
import FAQS from "./components/FAQS";
import HostingGrid from "./components/GridSection";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import NewTailored from "./components/NewTailored";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import { Suspense } from "react";
import CoreFeautures from "./components/CoreFeautures";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Best eCommerce Hosting in Nepal | For Online Stores",
  keywords:
    "ecommerce hosting in nepal, ecommerce hosting nest nepal, cheapest ecommerce hosting nepal, ecommerce hosting in kathmandu, buy ecommerce hosting nepal, enterprise hosting in nepal, ecommerce hosting sites nepal, enterprise cloud hosting nepal, high load hosting, fastest hosting for online stores nepal, best woocommerce hosting in nepal, ecommerce hosting price nepal, cloud hosting nepal, scalable hosting in nepal, cheapest managed hosting for ecommerce nepal, high speed hosting, ecommerce hosting with free ssl nepal, enterprise hosting providers in nepal, shared cloud hosting ecommerce nepal, best cloud hosting for ecommerce, auto scaling cloud hosting nepal, cloud hosting nepal, cloud hosting service in nepal, nest nepal cloud hosting, best wordpress hosting for ecommerce nepal, best webhosting for small business ecommerce, best hosting for ecommerce, best webshosting plan for ecommerce website, managed enterprise hosting, auto-scaling hosting for high-traffic ecommerce sites.",
  description:
    "Speed up your online store with high-performance eCommerce hosting in Nepal, with 99.9% uptime, local NVMe storage, and 24/7 support.",
  alternates: {
    canonical: "ecommerce-hosting-in-nepal/",
  },

  openGraph: {
    title: "Best eCommerce Hosting in Nepal | For Online Stores",
    description:
      "Speed up your online store with high-performance eCommerce hosting in Nepal, with 99.9% uptime, local NVMe storage, and 24/7 support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "ecommerce-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
      <TopHeader />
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
      <NewTailored />
      <DataCenter />
      <HostingGrid />
      <PeoplesChoice showStats={true} trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why />
      <FAQS />

    </>
  );
}
