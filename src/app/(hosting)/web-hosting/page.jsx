import FAQS from "@/components/home/FAQS";
import AfterHero from "@/components/layout/AfterHero";
import PeoplesChoice from "@/components/layout/PeoplesChoice";

import SupportAndGuidance from "@/components/reusables/SupportAndGuidance";
import LeftRight from "@/components/reusables/universal/LeftRight";
import AllConsistsOf from "./components/AllConsistsOf";
import BenefitsOfWeb from "./components/BenefitsOfWeb";
import BestNepaliHosting from "./components/BestNepaliHosting";
import BigImg from "./components/BigImg";
import CMS from "@/components/home/CMS";
import Comparision from "./components/Comparision";
import CreateAWebsite from "./components/CreateAWebsite";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import LotMoreThan from "./components/LotMoreThan";
import Panel from "./components/Panel";
import StandardOnAll from "./components/StandardOnAll";
import WeLoveHelping from "./components/WeLoveHelping";
import Search from "./components/Search";
import NewHero from "./components/NewHero";
import DomainSearch from "@/components/home/DomainSearch";
import WhyNest from "./components/WhyNest";
import Benefits from "./components/Benefits";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Unlimited Web Hosting in Nepal | Cloud Hosting & Servers",
  keywords:
    "web hosting in nepal, hosting in nepal, shared hosting in nepal, students hub hosting, developers hub hosting, corporate hub hosting, nest nepal hosting, cloud hosting, web host nepal, web hosting nepal, cheapest hosting in nepal, cheap hosting",
  description:
    "Buy best unlimited web hosting in Nepal with free Domain, SSL, cPanel, unlimited Space and bandwidth. 24x7 support, money back and 99.95% uptime guarantee.",

  openGraph: {
    title: "Buy Unlimited Web Hosting in Nepal | Cloud Hosting & Servers",
    description:
      "Buy best unlimited web hosting in Nepal with free Domain, SSL, cPanel, unlimited Space and bandwidth. 24x7 support, money back and 99.95% uptime guarantee.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

function page() {
  return (
    <>
      <NewHero />
      {/* <AfterHero /> */}
      <HostingPlans />
      <BenefitsOfWeb />
      <WeLoveHelping />
      {/* <Comparision /> */}
      {/* <Search /> */}
      {/* <Panel /> */}
      {/* <SupportAndGuidance /> */}
      <Benefits />
      <BestNepaliHosting />
      <StandardOnAll />
      {/* <AllConsistsOf /> */}
      {/* <LeftRight /> */}
      {/* <LotMoreThan /> */}
      {/* <BigImg /> */}
      {/* <CMS /> */}
      {/* <CreateAWebsite /> */}
      <WhyNest />
      <DomainSearch />
      <PeoplesChoice />
      <FAQS />
    </>
  );
}

export default page;
