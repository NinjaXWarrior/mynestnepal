import AfterHero from "@/components/layout/AfterHero";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import Comparision from "./components/Comparision";
import Reliability from "./components/Reliability";
import SupportAndGuidance from "@/components/reusables/SupportAndGuidance";
import Scalability from "./components/Scalability";
import FeelSecure from "./components/FeelSecure";
import AllInclude from "./components/AllInclude";
import Benefits from "./components/Benefits";
import WhoNeeds from "./components/WhoNeeds";
import SystemAdministrators from "./components/SystemAdministrators";
import Gamers from "./components/Gamers";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import FeelTheAdvantages from "./components/FeelTheAdvantages";
import HostYourOwnApps from "./components/HostYourOwnApps";
import FAQS from "./components/FAQS";
import Search from "./components/Search";
import NewHero from "./components/NewHero";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "#1 High Performance Nepal Based VPS Hosting - Nest Nepal",
  keywords:
    "local server in nepal, local server, nepal based vps, vps in nepal, nepal based vps hosting, vps located in nepal",
  description:
    "Get High-Performance Nepal based VPS Hosting with all the scalability, power, and security. Get started in just Rs. 999 with local VPS hosting in Nepal.",

  openGraph: {
    title: "#1 High Performance Nepal Based VPS Hosting - Nest Nepal",
    description:
      "Get High-Performance Nepal based VPS Hosting with all the scalability, power, and security. Get started in just Rs. 999 with local VPS hosting in Nepal.",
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
      <Comparision />
      <Search />
      <Reliability />
      <SupportAndGuidance />
      <Scalability />
      <FeelSecure />
      <AllInclude />
      <Benefits />
      <WhoNeeds />
      <SystemAdministrators />
      <Gamers />
      <PeoplesChoice />
      <FeelTheAdvantages />
      <HostYourOwnApps />
      <FAQS />
    </>
  );
}
