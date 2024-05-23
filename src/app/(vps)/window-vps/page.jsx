import Benefits from "./components/Benefits";
import BenefitsOfNepalVPS from "./components/BenefitsOfNepalVPS";
import Comparision from "./components/Comparision";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";
import BenefitsHeader from "./components/BenefitsHeader";

import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import DomainSearch from "@/components/home/DomainSearch";
import RightLeft from "@/components/reusables/universal/RightLeft";
import LeftRight from "@/components/reusables/universal/LeftRight";
import AfterHero from "@/components/reusables/AfterHero";
import StartJourney from "@/components/StartJourney";
import WorldMap from "@/components/home/WorldMap";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "#1 High Performance Nepal Based VPS Hosting - Nest Nepal",
  keywords:
    "local server in nepal, local server, nepal based vps, vps in nepal, nepal based vps hosting, vps located in nepal",
  description:
    "Get High-Performance Nepal based VPS Hosting with all the scalability, power, and security. Get started in just Rs. 999 with local VPS hosting in Nepal.",
  alternates: {
    canonical: "nepal-based-vps-hosting/",
  },

  openGraph: {
    title: "#1 High Performance Nepal Based VPS Hosting - Nest Nepal",
    description:
      "Get High-Performance Nepal based VPS Hosting with all the scalability, power, and security. Get started in just Rs. 999 with local VPS hosting in Nepal.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "nepal-based-vps-hosting/",
  },
};

export default async function page() {
  return (
    <>
      <SEOScript />
      <SEOSchema />
      <Hero />
      <AfterHero />
      <HostingPlans />
      <BenefitsOfNepalVPS />
      <WeLoveHelping />
      {/* <Comparision /> */}
      <WorldMap />
      <div id="whynest">
        <BenefitsHeader />
        <RightLeft
          subtitle="#1"
          title="Lightning-Speed Performance to Elevate Your Experience!"
          des="Our Windows VPS hosting is powered by high-performance hardware and cutting-edge technology, ensuring lightning-fast speeds and superior performance for your websites and applications."
          link="#plans"
          buttonName="Get Started"
          image="/images/windows/1.png"
          alt="scalability"
          // iconsrc="/images/nepal-vps/rli1.png"
        />
        <LeftRight
          subtitle="#2"
          title="Easily Scale Your Resources Whenever You Need Them."
          des="Effortlessly Adjust Your Hosting Resources to Match Your Growing Needs, Ensuring Your Online Presence Grows Seamlessly Alongside Your Business."
          link="#plans"
          buttonName="Get Started"
          image="/images/windows/2.png"
          alt="Experience peace of mind with our Nepal-based Virtual Private Server hosting. Your online security is our top priority. Benefit from reliable performance, local data protection, and a dedicated support team, ensuring your website stays secure and runs seamlessly in the heart of Nepal's hosting infrastructure."
          // iconsrc="/images/nepal-vps/rli2.png"
        />
      </div>
      <DomainSearch />
      <Benefits />
      <PeoplesChoice />
      <StartJourney />
      <FAQS />
    </>
  );
}
