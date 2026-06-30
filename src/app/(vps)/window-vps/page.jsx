import DataCenter from "@/app/(hosting)/web-hosting/components/DataCenter";
import HostingGrid from "@/app/(hosting)/web-hosting/components/GridSection";
import TailoredSolutions from "@/components/home/NewTailoredSolutions";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import NextHero from "./components/NextHero";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import WindowVpsComparison from "./components/WindowVpsComparison";
import CoreFeautures from "./components/CoreFeautures";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Fast and Reliable Windows VPS Hosting in Nepal | Nest Nepal",
  keywords:
    "windows vps, windows vps server, windows vps in nepal, windows vps nepal, windows vps server in nepal, windows vps hosting in  nepal, windows vps hosting nepal, windows vps provider, vps os windows, cheap windows vps, cheap windows vps hosting, cheap windows vps server, windows 10 vps hosting",
  description:
    "Buy Windows VPS hosting in Nepal at रु 1260/month from Nest Nepal. Get the best Windows VPS Server with dedicated CPU, RAM  and storage with 24/7 Support.",
  alternates: {
    canonical: "window-vps/",
  },

  openGraph: {
    title: "Fast and reliable Windows VPS Hosting in Nepal | Nest Nepal",
    description:
      "Buy Windows VPS hosting in Nepal at रु 1260/month from Nest Nepal. Get the best Windows VPS Server with dedicated CPU, RAM  and storage with 24/7 Support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "window-vps/",
  },
  twitter: {
    title: "Fast and reliable Windows VPS Hosting in Nepal | Nest Nepal",
    description:
      "Buy Windows VPS hosting in Nepal at रु 1260/month from Nest Nepal. Get the best Windows VPS Server with dedicated CPU, RAM  and storage with 24/7 Support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    card: "summary_large_image",
    url: "window-vps/",
  },
};

export default async function page() {
  return (
    <div className="">
      <Header />
      <SEOScript />
      <SEOSchema />
      <NextHero />
      <TrustedBy />
      <HostingPlans />
      <CoreFeautures />
      <WindowVpsComparison />
      <TailoredSolutions/>
      <DataCenter />
      <HostingGrid />
      <PeoplesChoice showStats={true} trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why />
      <FAQS />
    </div>
  );
}
