import Benefits from "./components/Benefits";
import BenefitsOfNepalVPS from "./components/BenefitsOfNepalVPS";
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
import Comparison from "./components/Comparison";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";


import Chat from "@/components/reusables/Chat";
import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import Guarantee from "@/components/reusables/Guarantee";
import Neststandard from "@/components/reusables/Neststandard";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Plan from "./components/Plan";
import Workspaces from "./components/Workspace";
import Testimonials from "@/components/home/Testimonials";
import Choose from "@/components/reusables/Choose";
import NewHero from "./components/NewHero";


export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Windows VPS Hosting | Windows VPS Server - Nest Nepal",
  keywords:
    "windows vps, windows vps server, windows vps in nepal, windows vps nepal, windows vps server in nepal, windows vps hosting in  nepal, windows vps hosting nepal, windows vps provider, vps os windows, cheap windows vps, cheap windows vps hosting, cheap windows vps server, windows 10 vps hosting",
  description:
    "Buy Windows VPS hosting in Nepal at Rs. 3475 per month from Nest Nepal. Get the best Windows VPS Server with dedicated CPU, RAM & storage with 24/7 Support.",
  alternates: {
    canonical: "window-vps/",
  },

  openGraph: {
    title: "Buy Windows VPS Hosting | Windows VPS Server - Nest Nepal",
    description:
      "Buy Windows VPS hosting in Nepal at Rs. 3475 per month from Nest Nepal. Get the best Windows VPS Server with dedicated CPU, RAM & storage with 24/7 Support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "window-vps/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
{/* 
      <Hero /> */}
     <NewHero />
      <Star />
      <Chat />
      <Plan />
      <Testimonials />
     
      <Choose />
      <Neststandard />
      <Workspaces />
      <Guarantee />
      <WebHostingBenefit title={"Benefits of Cloud Hosting"} />
      <Why />
      {/* <AfterHero />
      <HostingPlans />
      <BenefitsOfNepalVPS />
      <WeLoveHelping />
      <Comparison />
      <WorldMap /> */}
      {/* <div id="whynest">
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
      </div> */}
      {/* <DomainSearch />
      <Benefits />
      <PeoplesChoice />
      <StartJourney /> */}
      <FAQS />
      <Footer />
    </>
  );
}
