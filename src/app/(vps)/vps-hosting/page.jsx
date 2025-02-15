import Benefits from "./components/Benefits";
import BenefitsOfVPS from "./components/BenefitsOfVPS";
import Comparison from "./components/Comparison";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import OtherSimilar from "./components/OtherSimilar";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";

import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import DomainSearch from "@/components/home/DomainSearch";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";
import AfterHero from "@/components/reusables/AfterHero";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import WorldMap from "@/components/home/WorldMap";
import BenefitsHeader from "./components/BenefitsHeader";
import NewHero from "./components/NewHero"
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import Guarantee from "@/components/reusables/Guarantee";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Plan from "./components/Plan";
import Workspaces from "./components/Workspace";
import Testimonials from "@/components/home/Testimonials";
import Choose from "@/components/reusables/Choose";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Cheap Cloud VPS Hosting in Nepal - Nest Nepal",
  keywords:
    "vps hosting in nepal, vps in nepal, vps hosting, vps host nepal, buy vps in nepal, buy server in nepal, cloud server nepal, cloud nepal",
  description:
    "Buy VPS hosting in Nepal with Nest Nepal. We provide cheap yet #1 quality VPS hosting in Nepal with full root access, nvme-SSD disks, dedicated IPv4 & free control panel.",
  alternates: {
    canonical: "vps-hosting/",
  },

  openGraph: {
    title: "Buy Cheap Cloud VPS Hosting in Nepal - Nest Nepal",
    description:
      "Buy VPS hosting in Nepal with Nest Nepal. We provide cheap yet #1 quality VPS hosting in Nepal with full root access, nvme-SSD disks, dedicated IPv4 & free control panel.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "vps-hosting/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      {/* <Hero /> */}
      <NewHero />
      <Star />
      <HostingPlans />
      <CustomizedSolution />
      <Plan />
      <Choose />
     
  
      <TheNestStandard />
      <Workspaces />
      <Guarantee />
      <WebHostingBenefit title={"Benefits of Cloud Hosting"} />
      <Testimonials />
      <Why />

      {/* <AfterHero />
      <HostingPlans />
      <BenefitsOfVPS />
      <WeLoveHelping />
      <Comparison />
      <WorldMap /> */}
      {/* <div id="whynest">
        <BenefitsHeader
          buttonTitle="Navigating The Perks"
          title1="VPS Hosting"
          title2="with Nest Nepal"
          description="Elevate your online presence with Nest Nepal's VPS Hosting. Experience unparalleled performance, complete control over your server, and unmatched reliability for your website's success and scalability in the digital landscape."
        />
        <RightLeft
          subtitle="Dedicated Resources"
          title="Your Choice of Dedicated Resources"
          des="VPS hosting provides dedicated resources such as RAM (Random Access Memory), CPU, and storage specifically allocated to your virtual server, ensuring consistent performance and eliminating the risk of resource contention from other users."
          link="#plans"
          buttonName="Get Started"
          image="/images/vps/1.png"
          alt="get the dedicated resources for the vps you buy from nest nepal"
          iconsrc="/images/vps/rli1.png"
        />
      </div> */}
      {/* <LeftRight
        subtitle="Root Access"
        title="Your Server, Your Control"
        des="With VPS hosting, you have administrative access to the server, allowing you to have full control over your hosting environment and make customizations as needed."
        link="#plans"
        buttonName="Get Started"
        image="/images/vps/2.png"
        alt="Get the root control of the server"
        iconsrc="/images/vps/rli2.png"
      />
      <DomainSearch />
      <OtherSimilar />
      <Benefits />
      <PeoplesChoice /> */}
      <FAQS />
      <Footer />
    </>
  );
}
