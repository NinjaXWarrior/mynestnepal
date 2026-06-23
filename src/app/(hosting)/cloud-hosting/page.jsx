import Testimonials from "@/components/home/Testimonials";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Guarantee from "@/components/reusables/Guarantee";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import Star from "../../../components/reusables/Star";
import Comparision from "./components/Comparision";
import Functionality from "./components/Functionality";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import Workspace from "./components/Workspace";
// import WebHostingBenefit from "@/components/reusables/WebHostingBenefit";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";

import Header from "@/components/layout/header/Header";
import WebBenefit from "@/components/reusables/WebBenefit";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Ratings from "@/components/home/Ratings";
import TrustedBy from "@/components/home/TrustedBy";
import DataCenter from "../web-hosting/components/DataCenter";
import WebHosting from "../web-hosting/components/FeaturedApps";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import TailoredSolutions from "@/components/home/NewTailoredSolutions";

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
      <TrustedBy/>
      <Ratings />
      <HostingPlans />
      <TailoredSolutions/>
      <Comparision />
       <DataCenter />
      <WebHosting/>
      <PeoplesChoice trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why />
      <FAQS />
      
    </div>
  );
};

export default page;
