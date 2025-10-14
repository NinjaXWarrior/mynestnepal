import React from "react";
import Hero from "./components/Hero";
import Star from "../../../components/reusables/Star";
import HostingPlans from "./components/HostingPlans";
import Functionality from "./components/Functionality";
import Testimonials from "@/components/home/Testimonials";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Comparision from "./components/Comparision";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import Workspace from "./components/Workspace";
import Guarantee from "@/components/reusables/Guarantee";
// import WebHostingBenefit from "@/components/reusables/WebHostingBenefit";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";
import WebBenefit from "@/components/reusables/WebBenefit";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title:
    "#1 Managed Cloud Hosting in Nepal | NVMe SSD & LiteSpeed | Nest Nepal",
  keywords:
    "cloud hosting, managed cloud hosting, nest nepal cloud hosting, nest nepal cloud storage, free cloud hosting, cloud hosting platform, cloud hosting in nepal, cloud web hosting, google cloud hosting, self hosted cloud storage, cloud hosting linux, best cloud website hosting, cheap cloud hosting providers, data center, python cloud hosting, windows cloud hosting , local server in nepal, local web server linux, npm local server, cloud data center, buy cloud hosting, cheap cloud hosting, cloud hosting solutions, enterprise cloud hosting, reseller cloud hosting, secure cloud hosting, cheap cloud vps hosting, cloud application hosting, cloud email hosting, cloud website hosting, cloud vps server hosting, best cloud server hosting company, cloud computing hosting services, google cloud cpanel hosting, data center in nepal, cloud vps server hosting, cpanel cloud hosting, government integrated data center nepal, best cloud hosting for ecommerce, best cloud hosting with cpanel, nepali hosting company, server uptime guarantee, 24/7 hosting support nepal, free cloud hosting with cpanel, host security in cloud computing",
  description:
    "Get the best and fastest cloud hosting in Nepal at an affordable. Enjoy free domain name, SSL certification, and 99% guaranteed uptime with each purchase.",
  alternates: {
    canonical: "cloud-hosting/",
  },

  openGraph: {
    title:
      "#1 Managed Cloud Hosting in Nepal | NVMe SSD & LiteSpeed | Nest Nepal",
    description:
      "Get the best and fastest cloud hosting in Nepal at an affordable. Enjoy free domain name, SSL certification, and 99% guaranteed uptime with each purchase.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "cloud-hosting/",
  },
};

const page = () => {
  return (
    <div>
      <Header />
      <SEOScript />
      <SEOSchema />
      <Hero />
      <Star />
      <HostingPlans />
      <Functionality />
      <Testimonials />
      <CustomizedSolution />
      <Comparision />
      <TheNestStandard />
      <Workspace />
      <Guarantee />
      {/* <WebHostingBenefit title={"Benefits of Cloud Hosting"} /> */}
      <WebBenefit title={"Benefits of Cloud Hosting"} />
      <Why />
      <FAQS />
      <Footer />
    </div>
  );
};

export default page;
