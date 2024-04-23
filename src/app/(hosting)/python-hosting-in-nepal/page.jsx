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
      <BenefitsOfPython />
      <WeLoveHelping />
      <Comparison />
      <Benefits />
      <RightLeft
        subtitle="#1"
        title="Load Balancing and Auto-Scaling"
        image="/images/python/lr1.png"
        alt="get easily migrated to nest nepal"
        des="Implement load balancing and auto-scaling capabilities to distribute traffic evenly across multiple servers and automatically scale resources up or down based on demand, ensuring optimal performance and availability under varying workloads."
        buttonName="Get Started"
        link="#plans"
        iconsrc="/images/python/lrs1.png"
      />
      <LeftRight
        subtitle="#2"
        title="Advanced Monitoring and Analytics."
        des="Utilize advanced monitoring and analytics tools to track server performance, monitor resource utilization, identify bottlenecks, and optimize application performance in real-time."
        image="/images/python/lr2.png"
        alt="wordpress based sites are very fast with nest nepal hosting"
        link="#plans"
        buttonName="Get Started"
        iconsrc="/images/python/lrs2.png"
      />
      <RightLeft
        subtitle="#3"
        title="Developer-Friendly Tools & Services."
        image="/images/python/lr3.png"
        alt="get easily migrated to nest nepal"
        des="Access developer-friendly tools and utilities such as SSH (Secure Shell) access, Git integration, and remote debugging support, empowering developers to streamline development workflows and optimize application performance."
        buttonName="Get Started"
        link="#plans"
        iconsrc="/images/python/lrs1.png"
      />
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
      <DomainSearch />
      <MajorBenefits />
      <PeoplesChoice />
      <FAQS />
    </>
  );
}
