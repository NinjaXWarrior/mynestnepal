import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";

import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";

import DataCenter from "@/app/(hosting)/web-hosting/components/DataCenter";
import Ratings from "@/components/home/Ratings";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import FeaturedApps from "@/components/ui/FeaturedApps";
import InternationalVpsComparison from "./components/Comparison";
import NextHero from "./components/NextHero";
import TailoredSolutions from "@/components/home/NewTailoredSolutions";
import HostingGrid from "@/app/(hosting)/web-hosting/components/GridSection";
import CoreFeautures from "./components/CoreFeautures";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Fast & Secure VPS Hosting Nepal | Global Cloud Servers | Nest Nepal",
  keywords:
    "vps hosting in nepal, vps in nepal, vps hosting, vps host nepal, buy vps in nepal, buy server in nepal, cloud server nepal, cloud nepal",
  description:
    "Host globally with Nest Nepal VPS. Access international & Nepal-based servers, Linux & Windows options, root access, uptime guarantee & 24/7 expert support.",
  alternates: {
    canonical: "vps-hosting/",
  },

  openGraph: {
    title:
      "Fast & Secure VPS Hosting Nepal | Global Cloud Servers | Nest Nepal",
    description:
      "Host globally with Nest Nepal VPS. Access international & Nepal-based servers, Linux & Windows options, root access, uptime guarantee & 24/7 expert support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "vps-hosting/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <NextHero />
      <TrustedBy />
      <Ratings />
      <HostingPlans />
      <CoreFeautures />
      <InternationalVpsComparison />
      <TailoredSolutions/>
      <DataCenter />
      <HostingGrid />
      <PeoplesChoice showStats={true} trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why />
      <FAQS />

    </>
  );
}
