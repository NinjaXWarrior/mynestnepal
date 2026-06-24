import Header from "@/components/layout/header/Header";
import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";

import NewHero from "./components/NewHero";

import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import Why from "@/components/reusables/Why";
import DataCenter from "../web-hosting/components/DataCenter";
import WebHosting from "../web-hosting/components/FeaturedApps";
import AboutStats from "./components/AboutStats";
import NodeAccordion from "./components/NodeAccordion";
import Workspace from "./components/Workspace";
import Comparision from "./components/Comparison";
import TailoredSolutions from "@/components/home/NewTailoredSolutions";
import HostingGrid from "../web-hosting/components/GridSection";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Nodejs Hosting in Nepal | Best Nodejs Hosting - Nest Nepal",
  keyword:
    "Python hosting in Nepal, web hosting, server hosting, Python web applications, Django Hosting in Nepal, Django web hosting, Django host, Flask, WSGI, Python hosting plans, Python hosting providers, reliable hosting, fast hosting, affordable hosting",
  description:
    "Deploy Node.js or MERN stack apps with Nest Nepal in minutes. Start with basic Node.js hosting and scale up to dedicated servers as your needs grow.",
  alternates: {
    canonical: "nodejs-hosting-in-nepal/",
  },

  openGraph: {
    title: "Nodejs Hosting in Nepal | Best Nodejs Hosting - Nest Nepal",
    description:
      "Deploy Node.js or MERN stack apps with Nest Nepal in minutes. Start with basic Node.js hosting and scale up to dedicated servers as your needs grow.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "nodejs-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <NewHero />
      <TrustedBy />
      {/* <Star /> */}
      <HostingPlans />
      <TailoredSolutions/>
      <Comparision />
      <DataCenter />
      <HostingGrid />
      <PeoplesChoice showStats={true} trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why />
      <FAQS />
      
    </>
  );
}
