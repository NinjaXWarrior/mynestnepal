import AfterHero from "@/components/layout/AfterHero";
import Hero from "./components/Hero";
import Plans from "./components/Plans";
import Comparision from "./components/Comparision";
import StandardOnAll from "./components/StandardOnAll";
import BestNepaliHosting from "./components/BestNepaliHosting";
import BuildIdeasWithEase from "./components/BuildIdeasWithEase";
import CoolColaboration from "./components/CoolColaboration";
import RealTime from "./components/RealTime";
import FAQS from "./components/FAQS";
import NewHero from "./components/NewHero";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import DomainSearch from "@/components/home/DomainSearch";
import CreateAWebsite from "./components/CreateAWebsite";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import LeftRight from "@/components/reusables/universal/LeftRight";
import RightLeft from "@/components/reusables/universal/RightLeft";
import AllPlans from "./components/AllPlans";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Microsoft Office 365 in Nepal | Trusted Microsoft Reseller",
  keywords:
    "office 365, microsoft 365, outlook 365, microsoft 365 office, office outlook 365, microsoft 365 pricing, mail 365, mail 365 outlook, microsoft outlook 365, microsoft office, email 365, windows 365, microsoft 365 email, microsoft 365 pricing, microsoft 365 business, buy microsoft office, microsoft products, microsoft 365 price in nepal, office 365 price in nepal, microsoft 365 reseller in nepal, Microsoft Office 365 in nepal, microsoft reseller in nepal",
  description:
    "Buy Microsoft Office 365 from a trustworthy Microsoft reseller in Nepal. Enjoy genuine software and top-notch support for your productivity requirements.",

  openGraph: {
    title: "Buy Microsoft Office 365 in Nepal | Trusted Microsoft Reseller",
    description:
      "Buy Microsoft Office 365 from a trustworthy Microsoft reseller in Nepal. Enjoy genuine software and top-notch support for your productivity requirements.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      <NewHero />
      {/* <AfterHero /> */}
      <Plans />
      <AllPlans />
      <WeLoveHelping />
      {/* <Search /> */}
      <Comparision />
      {/* <StandardOnAll />
      <WeLoveHelping />
      <BestNepaliHosting />
      <BuildIdeasWithEase />
      <CoolColaboration />
      <RealTime /> */}
      <RightLeft
        subtitle="Apps & Extensions"
        title="Comprehensive Suite of Applications"
        des="Microsoft Office 365 provides a comprehensive suite of productivity applications, including Word, Excel, PowerPoint, Outlook, OneNote, and more. This allows you to have all the essential tools for creating, editing, and collaborating on various types of documents."
        link="#plans"
        buttonName="Get Started"
        image="/images/microsoft/i1.png"
        alt="Your Online Store powered by Cloud."
      />{" "}
      <LeftRight
        subtitle="Cloud Based"
        title="Cloud-Based Accessibility"
        des="Office 365 is cloud-based, meaning you can access your files and applications from anywhere, using any device with an internet connection. This flexibility enables you to work on your documents on the go, collaborate with teammates remotely, and access your files from multiple devices seamlessly."
        link="#plans"
        buttonName="Get Started"
        image="/images/microsoft/i2.png"
        alt="We offer a free migration service to help our customers transfer their data from their existing hosting provider to our cloud platform with ease."
      />
      <DomainSearch />
      <CreateAWebsite />
      <FAQS />
      <PeoplesChoice />
    </>
  );
}
