import Star from "@/components/reusables/Star";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import Functionality from "./components/Functionality";
import Testimonials from "@/components/home/Testimonials";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import ImageCards from "./components/ImageCards";
import Guarantee from "@/components/reusables/Guarantee";
import NewBenefit from "./components/NewBenefit";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";

import Header from "@/components/layout/header/Header";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Comparision from "./components/Comparison";
import TrustedBy from "@/components/home/TrustedBy";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import AboutStats from "@/components/home/AboutStats";
import DataCenter from "../web-hosting/components/DataCenter";
import WebHosting from "../web-hosting/components/FeaturedApps";
import TailoredSolutions from "@/components/home/NewTailoredSolutions";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Python Hosting in Nepal | Django Hosting - Nest Nepal",
  keywords:
    "Python hosting in Nepal, web hosting, server hosting, Python web applications, Django Hosting in Nepal, Django web hosting, Django host, Flask, WSGI, Python hosting plans, Python hosting providers, reliable hosting, fast hosting, affordable hosting",
  description:
    "Buy the best Python hosting in Nepal | Django hosting in Nepal with nvme-SSD space, free ssl, unlimited websites, & instant provisioning.",
  alternates: {
    canonical: "python-hosting-in-nepal/",
  },

  openGraph: {
    title: "Python Hosting in Nepal | Django Hosting - Nest Nepal",
    description:
      "Buy the best Python hosting in Nepal | Django hosting in Nepal with nvme-SSD space, free ssl, unlimited websites, & instant provisioning.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "python-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOSchema />
      <SEOScript />
      <Hero />
      <TrustedBy />
      <Star />
      <HostingPlans />
      <TailoredSolutions/>
      <Comparision />
      <DataCenter />
      <WebHosting/>
      <PeoplesChoice trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why />
      <FAQS />
      
    </>
  );
}
