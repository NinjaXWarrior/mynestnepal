import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";

import DataCenter from "@/app/(hosting)/web-hosting/components/DataCenter";
// import HostingGrid from "@/app/(hosting)/web-hosting/components/GridSection";
import Ratings from "@/components/home/Ratings";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import ComparisonSection from "./components/ComparisonSection";
import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import NextHero from "./components/NextHero";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import CoreFeautures from "./components/CoreFeautures";
import TailoredSolutions from "./components/NewTailoredSolutions";
import VPSHostingGrid from "./components/NepalVPSGrid";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "VPS Hosting in Nepal | Nepal-Based VPS Server | Nest Nepal",
  keywords: "vps hosting, vps hosting Nepal, vps hosting in nepal",
  description:
    "Deploy high-performance, isolated VPS in Nepal, designed for developers and enterprises needing maximum speed, root control, and local low-latency routing.",
  alternates: {
    canonical: "nepal-based-vps-hosting/",
  },

  openGraph: {
    title: "VPS Hosting in Nepal | Nepal-Based VPS Server | Nest Nepal",
    description:
      "Deploy high-performance, isolated VPS in Nepal, designed for developers and enterprises needing maximum speed, root control, and local low-latency routing.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "nepal-based-vps-hosting/",
  },
};

const dataCenterContent = {
  title: "Local Data Center for Better Performance",
  paragraphs: [
    "Our local Nepal-based data center facilities reduce network latency and maximize processing speeds for your corporate software. By hosting your live systems closer to your location, your server responds much faster to local users.",
    "We run our VPS cloud network within a top-tier facility in Nepal, utilizing advanced NVMe SSD storage components to ensure a solid 99.9% server uptime guarantee, lower routing latency, and peak performance for your software. ",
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
      <ComparisonSection />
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
