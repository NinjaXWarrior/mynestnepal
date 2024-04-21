import SupportAndGuidance from "@/components/reusables/SupportAndGuidance";
import Features from "./components/Features";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import AndMore from "./components/AndMore";
import BenefitsOfTomcatHosting from "./components/BenefitsOfTomcatHosting";
import CMS from "./components/CMS";
import Migrate from "./components/Migrate";
import PoweredByTomcat from "./components/PoweredByTomcat";
import InOurHands from "./components/InOurHands";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import FAQS from "./components/FAQS";
import SEOScript from "./components/SEOScript";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Tomcat Hosting in Nepal | Best Tomcat Hosting - Nest Nepal",
  keyword:
    "tomcat hosting in nepal, java hosting in nepal, apache hosting in nepal, tomcat apache hosting in nepal",
  description:
    "Buy Tomcat Hosting in Nepal from Nest Nepal and enjoy high-performance server capabilities. Get affordable prices and reliable service for your web applications.",
  alternates: {
    canonical: "tomcat-hosting-in-nepal/",
  },

  openGraph: {
    title: "Tomcat Hosting in Nepal | Best Tomcat Hosting - Nest Nepal",
    description:
      "Buy Tomcat Hosting in Nepal from Nest Nepal and enjoy high-performance server capabilities. Get affordable prices and reliable service for your web applications.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "tomcat-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
      <SEOScript />
      <Hero />
      <Features />
      <HostingPlans />
      <SupportAndGuidance />
      <AndMore />
      <BenefitsOfTomcatHosting />
      <CMS />
      <Migrate />
      <PoweredByTomcat />
      <InOurHands />
      <WeLoveHelping />
      <FAQS />
    </>
  );
}
