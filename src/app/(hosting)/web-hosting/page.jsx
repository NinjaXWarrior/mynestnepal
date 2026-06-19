import Testimonials from "@/components/home/Testimonials";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Guarantee from "@/components/reusables/Guarantee";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import Comparison from "./components/Comparison";
import Functionality from "./components/Functionality";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import Workspace from "./components/Workspace";
import FAQS from "@/components/home/FAQS";
import Ratings from "@/components/home/Ratings";
import TrustedBy from "@/components/home/TrustedBy";

import Header from "@/components/layout/header/Header";
import WebBenefit from "@/components/reusables/WebBenefit";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import TailoredSolutions from "@/components/home/NewTailoredSolutions";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Unlimited Web Hosting in Nepal | Cloud Hosting & Servers",
  keywords:
    "web hosting in nepal, hosting in nepal, shared hosting in nepal, students hub hosting, developers hub hosting, corporate hub hosting, nest nepal hosting, cloud hosting, web host nepal, web hosting nepal, cheapest hosting in nepal, cheap hosting",
  description:
    "Buy best unlimited web hosting in Nepal with free Domain, SSL, cPanel, unlimited Space and bandwidth. 24x7 support, money back and 99.95% uptime guarantee.",
  alternates: {
    canonical: "web-hosting/",
  },

  openGraph: {
    title: "Buy Unlimited Web Hosting in Nepal | Cloud Hosting & Servers",
    description:
      "Buy best unlimited web hosting in Nepal with free Domain, SSL, cPanel, unlimited Space and bandwidth. 24x7 support, money back and 99.95% uptime guarantee.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "web-hosting/",
  },
};

const page = () => {
  return (
    <div className="bg-[#F8F9FA]">
      <TopHeader />
      <Header />
      <SEOSchema />
      <SEOScript />
      <Hero />
      <TrustedBy />
      <Ratings  />
      <HostingPlans />
      <TailoredSolutions />
      {/* <Testimonials /> */}
      {/* <CustomizedSolution /> */}
      <Comparison />
      <TheNestStandard />
      <Workspace />
      <Guarantee />
      {/* <WebHostingBenefit title={"Benefits of Web Hosting"} /> */}
      <WebBenefit title={"Benefits of Web Hosting"} /> 
      <Why />
      <FAQS />
      
   </div>  );
};

export default page;
