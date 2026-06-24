import AboutStats from "@/app/(general)/about/components/AboutStats";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";

import DataCenter from "@/app/(hosting)/web-hosting/components/DataCenter";
import Ratings from "@/components/home/Ratings";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import FeaturedApps from "@/components/ui/FeaturedApps";
import ComparisonSection from "./components/ComparisonSection";
import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import NepalBasedFeatures from "./components/NepalBasedFeatures";
import NextHero from "./components/NextHero";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import HostingGrid from "@/app/(hosting)/web-hosting/components/GridSection";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Fast & Reliable VPS Hosting in Nepal | Local Data Centers",
  keywords:
    "vps hosting in nepal, nest nepal vps hosting, nest nepal local vps, best vps provider in nepal, local vps hosting nepal, vps in nepal, linux vps, nvme vps, cheap vps, vps ssd, data center, local server ip, local web server linux, local web server, npm local server, linux cloud vps​, cloud data center, virtual private server, vps nepal based server price, cheap vps hosting nepal, free vps server linux, cheap linux vps hosting, cheap vps server hosting, reliable vps hosting, cheap vps with cpanel, cloud vps hosting nepal, vps with root access nepal, ssd vps server, best virtual private server, virtual private server hosting free, windows virtual private server hosting, data center in nepal, government integrated data center nepal, nepali hosting company, server uptime guarantee, 24/7 hosting support nepal, vps hosting for developers in nepal, buy vps server in nepal with dedicated ip, fast and secure nepal based virtual servers",
  description:
    "Upgrade to VPS in Nepal with cPanels, full root access, 99.9% uptime, and NVMe SSD. Enjoy fast setup, local IPs, and dedicated support from Nest Nepal today.",
  alternates: {
    canonical: "nepal-based-vps-hosting/",
  },

  openGraph: {
    title: "Fast & Reliable VPS Hosting in Nepal | Local Data Centers",
    description:
      "Upgrade to VPS in Nepal with cPanels, full root access, 99.9% uptime, and NVMe SSD. Enjoy fast setup, local IPs, and dedicated support from Nest Nepal today.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "nepal-based-vps-hosting/",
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
      <ComparisonSection />
      <DataCenter />
      <HostingGrid />
      <PeoplesChoice showStats={true} trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why />
      <FAQS />

    </>
  );
}
