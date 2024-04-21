import AfterHero from "@/components/layout/AfterHero";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import Comparison from "./components/Comparison";
import Panel from "./components/Panel";
import SupportAndGuidance from "@/components/reusables/SupportAndGuidance";
import PoweredByCloud from "./components/PoweredByCloud";
import Migrate from "./components/Migrate";
import Features from "./components/Features";
import LeftRight from "./components/LeftRight";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import AndMore from "./components/AndMore";
import LakhsOfPlugins from "./components/LakhsOfPlugins";
import WeHelpYou from "./components/WeHelpYou";
import FAQS from "./components/FAQS";
import BenefitsOfPythonHosting from "./components/BenefitsOfPythonHosting";
import SEOScript from "./components/SEOScript";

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
      <SEOScript />
      <Hero />
      <AfterHero />
      <HostingPlans />
      <WeLoveHelping />
      <Comparison />
      {/* <Search /> */}
      <Panel />
      <SupportAndGuidance />
      <PoweredByCloud />
      <Migrate />
      <Features />
      <BenefitsOfPythonHosting />
      <LeftRight />
      <PeoplesChoice />
      <AndMore />
      <LakhsOfPlugins />
      <WeHelpYou />
      <FAQS />
    </>
  );
}
