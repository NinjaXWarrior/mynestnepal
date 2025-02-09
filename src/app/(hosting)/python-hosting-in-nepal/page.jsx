// import AfterHero from "@/components/layout/AfterHero";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import Comparison from "./components/Comparison";
import Panel from "./components/Panel";
import SupportAndGuidance from "@/components/reusables/SupportAndGuidance";
import PoweredByCloud from "./components/PoweredByCloud";
import Migrate from "./components/Migrate";
import Features from "./components/Features";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import AndMore from "./components/AndMore";
import LakhsOfPlugins from "./components/LakhsOfPlugins";
import WeHelpYou from "./components/WeHelpYou";
import FAQS from "./components/FAQS";
import BenefitsOfPythonHosting from "./components/BenefitsOfPythonHosting";
import SEOScript from "./components/SEOScript";
import AfterHero from "@/components/reusables/AfterHero";
import DomainSearch from "@/components/home/DomainSearch";
import Benefits from "./components/Benefits";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";
import MajorBenefits from "./components/MajorBenefits";
import BenefitsOfPython from "./components/BenefitsOfPython";
import StartJourney from "@/components/StartJourney";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";

import Testimonials from "@/components/home/Testimonials";
import Chat from "@/components/reusables/Chat";
import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import Guarantee from "@/components/reusables/Guarantee";
import Neststandard from "@/components/reusables/Neststandard";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Plan from "./components/Plan";
import Workspaces from "./components/Workspace";
import NewHero from "./components/NewHero";
import NewBenefit from "./components/NewBenefit";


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
      <Header />
      <SEOScript />
      {/* <Hero /> */}
      <NewHero />
      <Star />
      <HostingPlans />
      <Plan />
      <Chat />
      <Testimonials />
      <Comparison />
      {/* <Neststandard /> */}
      <Workspaces />
      <Guarantee />
      <NewBenefit />
      {/* <WebHostingBenefit title={"Benefits of Python Hosting"} /> */}
      <Why />
      {/* <AfterHero />
      <HostingPlans />
      <BenefitsOfPython />
      <WeLoveHelping />
      <Comparison />
      <Benefits /> */}
      {/* <RightLeft
        subtitle="#1"
        title="Lightning-Quick Network Speed for Optimal Performance."
        image="/images/python/lr1.png"
        alt="get easily migrated to nest nepal"
        des="Benefit from lightning-fast network speeds of up to 300 Mb/s, ensuring rapid data transfer and smooth performance for your Python applications. Experience minimal latency and maximum responsiveness for seamless user experiences."
        buttonName="Get Started"
        link="#plans"
        // iconsrc="/images/python/lrs1.png"
      />
      <LeftRight
        subtitle="#2"
        title="Seamless and Effortless Auto-Scaling Capabilities."
        des="Scale your Python applications effortlessly as your business grows with our easy scaling capabilities. Whether you're experiencing sudden spikes in traffic or planning for future expansion, our platform allows you to adjust resources on-the-fly to accommodate changing demands."
        image="/images/python/lr2.png"
        alt="wordpress based sites are very fast with nest nepal hosting"
        link="#plans"
        buttonName="Get Started"
        // iconsrc="/images/python/lrs2.png"
      /> */}
      {/* <RightLeft
        subtitle="#3"
        title="Comprehensive Monitoring and Analytics Solutions."
        image="/images/python/lr3.png"
        alt="get easily migrated to nest nepal"
        des="Gain insights into the performance and health of your Python applications with built-in monitoring and analytics tools, allowing you to identify and address issues proactively."
        buttonName="Get Started"
        link="#plans"
        // iconsrc="/images/python/lrs1.png"
      /> */}
      {/* <Search /> */}
      {/* <Panel /> */}
      {/* <SupportAndGuidance /> */}
      {/* <PoweredByCloud /> */}
      {/* <Migrate /> */}
      {/* <Features /> */}
      {/* <BenefitsOfPythonHosting /> */}
      {/* <LeftRight /> */}
      {/* <AndMore /> */}
      {/* <LakhsOfPlugins /> */}
      {/* <WeHelpYou /> */}
      {/* <DomainSearch />
      <MajorBenefits />
      <PeoplesChoice />
      <StartJourney /> */}
      <FAQS />
      <Footer />
    </>
  );
}
