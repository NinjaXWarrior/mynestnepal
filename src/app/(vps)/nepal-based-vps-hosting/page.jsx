import Benefits from "./components/Benefits";
import BenefitsOfNepalVPS from "./components/BenefitsOfNepalVPS";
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
import Comparison from "./components/Comparison";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero"
import Chat from "@/components/reusables/Chat";
import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import Guarantee from "@/components/reusables/Guarantee";
import Neststandard from "@/components/reusables/Neststandard";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Plan from "./components/Plan";
import Workspaces from "./components/Workspace";
import Testimonials from "@/components/home/Testimonials";
import Choose from "../../../components/reusables/Choose";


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
      <Header />
      <SEOScript />
      <SEOSchema />
      {/* <Hero /> */}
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
      <Comparison /> */}
      {/* <div id="whynest">
        <RightLeft
          subtitle="Scalability"
          title="Boost your Digital Business Potential With Nepal Based VPS Hosting"
          des="As a client-first company, we strive to keep the prices affordable for all and help them achieve state of the art services and eventually level up their digital presence. Now unlock all the benefits of VPS Hosting in Nepal without paying hefty price tags."
          link="#plans"
          buttonName="Get Started"
          image="/images/nepal-vps/1.png"
          alt="scalability"
          iconsrc="/images/nepal-vps/rli1.png"
        />
        <LeftRight
          subtitle="Security"
          title="Feel secure with Nepal based Virtual Private Server"
          des="As a client-first company, we strive to keep the prices affordable for all and help them achieve state of the art services and eventually level up their digital presence. Now unlock all the benefits of VPS Hosting in Nepal without paying hefty price tags."
          link="#plans"
          buttonName="Get Started"
          image="/images/nepal-vps/2.png"
          alt="Experience peace of mind with our Nepal-based Virtual Private Server hosting. Your online security is our top priority. Benefit from reliable performance, local data protection, and a dedicated support team, ensuring your website stays secure and runs seamlessly in the heart of Nepal's hosting infrastructure."
          iconsrc="/images/nepal-vps/rli2.png"
        />
        <RightLeft
          subtitle="Speed Your eCommerce Stores with us"
          title="Big or Small, We understand it's your Passion."
          des="For ecommerce stores, this flexibility & Speed is a must, as it allows you to cope with traffic spikes and increased pressure caused by payment processing and other sensitive actions."
          link="#plans"
          buttonName="Get Started"
          image="/images/nepal-vps/3.png"
          alt="Speed your eCommerce Stores with us"
          iconsrc="/images/nepal-vps/rli1.png"
        />
        <LeftRight
          subtitle="System Administrators"
          title="It's Made perfectly for System admins like you."
          des="If you're a System administrator who is Managing your Business's Online Presence, Nepal Based VPS Hosting may be the Perfect Choice for you. As Your Business is in Nepal, What do you think about Keeping your Website Physically in Nepal ?"
          link="#plans"
          buttonName="Get Started"
          image="/images/nepal-vps/4.png"
          alt="system administrators"
          iconsrc="/images/nepal-vps/rli2.png"
        />
        <RightLeft
          subtitle="Gamers"
          title="Experience Ultra-Low Latency with Our Game Servers."
          des="If you're a Gamer Planning to Game in your Own Server then Nepal Based Server would be the Perfect Choice. We guarantee you the average latency of 5ms."
          link="#plans"
          buttonName="Get Started"
          image="/images/nepal-vps/5.png"
          alt="If you're a gamer looking to host your own server, consider our Nepal-based Virtual Private Server for the ultimate gaming experience. Experience a flawless gaming environment with an assured average latency of just 5ms, making it the ideal choice for gaming enthusiasts seeking top-notch performance and responsiveness."
          iconsrc="/images/nepal-vps/rli1.png"
        />
      </div> */}
      {/* <DomainSearch />
      <OtherSimilar />
      <Benefits />
      <PeoplesChoice /> */}
      <FAQS />
      <Footer />
    </>
  );
}
