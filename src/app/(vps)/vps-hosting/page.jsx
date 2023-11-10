import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import Comparison from "./components/Comparison";
import VpsHostingInNepal from "./components/VpsHostingInNepal";
import SupportAndGuidance from "@/components/reusables/SupportAndGuidance";
import WhoNeeds from "./components/WhoNeeds";
import EmailServer from "./components/EmailServer";
import Benefits from "./components/Benefits";
import LeftRight from "./components/LeftRight";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import QualityVpsHosting from "./components/QualityVpsHosting";
import CountTheAdvantages from "./components/CountTheAdvantages";
import Gamers from "./components/Gamers";
import FAQS from "./components/FAQS";
import AllInclude from "../nepal-based-vps-hosting/components/AllInclude";
import Search from "./components/Search";
import NewHero from "./components/NewHero";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Cheap Cloud VPS Hosting in Nepal - Nest Nepal",
  keywords:
    "vps hosting in nepal, vps in nepal, vps hosting, vps host nepal, buy vps in nepal, buy server in nepal, cloud server nepal, cloud nepal",
  description:
    "Buy VPS hosting in Nepal with Nest Nepal. We provide cheap yet #1 quality VPS hosting in Nepal with full root access, nvme-SSD disks, dedicated IPv4 & free control panel.",

  openGraph: {
    title: "Buy Cheap Cloud VPS Hosting in Nepal - Nest Nepal",
    description:
      "Buy VPS hosting in Nepal with Nest Nepal. We provide cheap yet #1 quality VPS hosting in Nepal with full root access, nvme-SSD disks, dedicated IPv4 & free control panel.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      <NewHero />
      <HostingPlans />
      <WeLoveHelping />
      <Comparison />
      <Search />
      <VpsHostingInNepal />
      <SupportAndGuidance />
      <WhoNeeds />
      <EmailServer />
      <AllInclude />
      <Benefits />
      <LeftRight />
      <PeoplesChoice />
      <QualityVpsHosting />
      <CountTheAdvantages />
      <Gamers />
      <FAQS />
    </>
  );
}
