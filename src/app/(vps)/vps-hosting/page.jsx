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
// import HostingGrid from "@/app/(hosting)/web-hosting/components/GridSection";
import CoreFeautures from "./components/CoreFeautures";
import VPSHostingGrid from "./components/InternationalVpsGrid";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "International VPS Hosting | Global Infrastructure | Nepal",
  keywords: "International VPS Hosting ",
  description:
    "Set up high-performance virtual private servers across global data center zones with full root access, unmetered bandwidth, and 24/7 local support.",
  alternates: {
    canonical: "vps-hosting/",
  },

  openGraph: {
    title: "International VPS Hosting | Global Infrastructure | Nepal",
    description:
      "Set up high-performance virtual private servers across global data center zones with full root access, unmetered bandwidth, and 24/7 local support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "vps-hosting/",
  },
};

const dataCenterContent = {
  title:
    " A Trusted, Authorized Infrastructure Partner for International Hosting",
  paragraphs: [
    "As a fully registered and regulated corporate business entity in Nepal, Nest Nepal provides completely transparent cloud services. We eliminate purchasing risks by delivering official VAT invoices and local business accountability.",
    "Our globally managed server network operates under strict data security protocols, ensuring maximum application protection. Partnering with us grants your business top-tier cloud architecture backed by legally binding local service contracts.",
  ],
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
      <TailoredSolutions />
      <DataCenter
        sectionTitle={dataCenterContent.title}
        sectionParagraphs={dataCenterContent.paragraphs}
      />
      {/* <HostingGrid /> */}
      <VPSHostingGrid />
      <PeoplesChoice
        showStats={true}
        trustedText="white"
        padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] "
        textClassName={"text-white!"}
        bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)"
      />
      <Why />
      <FAQS />
    </>
  );
}
