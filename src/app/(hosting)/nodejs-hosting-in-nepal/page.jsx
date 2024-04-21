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
import FAQS from "./components/FAQS";
import BenefitsOfNodejsHosting from "./components/BenefitsOfNodejsHosting";
import SEOScript from "./components/SEOScript";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Nodejs Hosting in Nepal | Best Nodejs Hosting - Nest Nepal",
  keyword:
    "nodejs hosting in nepal, javascript hosting in nepal, express js hosting in nepal, react hosting in nepal, mern stack hosting in nepal, best nodejs hosting in nepal",
  description:
    "Deploy Nodejs application or website with Nest Nepal in few minutes. Whether you're looking for nodejs hosting in Nepal or mern stack hosting in Nepal, You can begin with basic nodejs hosting and scale up to dedicated servers as your requirement grows.",
  alternates: {
    canonical: "nodejs-hosting-in-nepal/",
  },

  openGraph: {
    title: "Nodejs Hosting in Nepal | Best Nodejs Hosting - Nest Nepal",
    description:
      "Deploy Nodejs application or website with Nest Nepal in few minutes. Whether you're looking for nodejs hosting in Nepal or mern stack hosting in Nepal, You can begin with basic nodejs hosting and scale up to dedicated servers as your requirement grows.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "nodejs-hosting-in-nepal/",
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
      <BenefitsOfNodejsHosting />
      <LeftRight />
      <PeoplesChoice />
      <AndMore />
      <LakhsOfPlugins />
      <FAQS />
    </>
  );
}
