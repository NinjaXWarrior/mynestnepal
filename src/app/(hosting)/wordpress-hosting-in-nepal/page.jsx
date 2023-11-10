import AfterHero from "@/components/layout/AfterHero";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import Comparison from "./components/Comparison";
import Search from "./components/Search";
import Panel from "./components/Panel";
import InOurHands from "./components/InOurHands";
import Include from "./components/Include";
import BenefitsOfWordpress from "./components/BenefitsOfWordpress";
import LeftRight from "./components/LeftRight";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import LakhsOfPlugins from "./components/LakhsOfPlugins";
import Features from "./components/Features";
import AndMore from "./components/AndMore";
import CreateAWebsite from "./components/CreateAWebsite";
import FAQS from "./components/FAQ";
import SupportAndGuidance from "@/components/reusables/SupportAndGuidance";
import WooCommerce from "./components/WooCommerce";
import NewHero from "./components/NewHero";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Managed & Fast WordPress Hosting in Nepal - Nest Nepal",
  keywords:
    "wordpress hosting in nepal, wordpress host, cheapest hosting wordpress, wordpress web hosting, wordpress hosting nepal, cheap wordpress hosting, cloud hosting nepal",
  description:
    "Nest Nepal offers cheap & optimized wordpress cloud hosting in Nepal that is faster than ever included with free domain name, SSL & 99% guaranteed uptime.",

  openGraph: {
    title: "Managed & Fast WordPress Hosting in Nepal - Nest Nepal",
    description:
      "Nest Nepal offers cheap & optimized wordpress cloud hosting in Nepal that is faster than ever included with free domain name, SSL & 99% guaranteed uptime.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      <NewHero />
      <AfterHero />
      <HostingPlans />
      <WeLoveHelping />
      <Comparison />
      <Search />
      <Panel />
      <SupportAndGuidance />
      <WooCommerce />
      <InOurHands />
      <Include />
      <BenefitsOfWordpress />
      <LeftRight />
      <PeoplesChoice />
      <LakhsOfPlugins />
      <Features />
      <AndMore />
      <CreateAWebsite />
      <FAQS />
    </>
  );
}
