import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import Hero from "./components/Hero";
import Plans from "./components/Plans";
import Features from "./components/Features";
import Security from "./components/Security";
import SupportAndGuidance from "@/components/reusables/SupportAndGuidance";
import EaseComfortability from "./components/EaseComfortability";
import EmailEssentials from "./components/EmailEssentials";
import Collaborate from "./components/Collaborate";
import NoSpam from "./components/NoSpam";
import FAQS from "./components/FAQS";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "OX APP Suite in Nepal | Business Email Solution - Nest Nepal",
  keywords:
    "ox app suite in nepal, ox mail in nepal, business email hosting in nepal",
  description:
    "Give your Brand a Pro Look With OX APP Suite in Nepal. Own a Professional Email of your Business Domain Today! From Affordable OX APP Suite Plans.",

  openGraph: {
    title: "OX APP Suite in Nepal | Business Email Solution - Nest Nepal",
    description:
      "Give your Brand a Pro Look With OX APP Suite in Nepal. Own a Professional Email of your Business Domain Today! From Affordable OX APP Suite Plans.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      <Hero />
      <Plans />
      <WeLoveHelping />
      <Features />
      <Security />
      <SupportAndGuidance />
      <EaseComfortability />
      <EmailEssentials />
      <Collaborate />
      <NoSpam />
      <FAQS />
    </>
  );
}
