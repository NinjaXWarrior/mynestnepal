import Hero from "./components/Hero";
import NewHero from "./components/NewHero"
import Benefits from "./components/Benefits";
import Comparison from "./components/Comparison";
import BenefitsOfWeb from "./components/BenefitsOfWeb";
import StandardOnAll from "./components/StandardOnAll";
import HostingPlans from "./components/HostingPlans";
import BestNepaliHosting from "./components/BestNepaliHosting";
import SEOScript from "./components/SEOScript";
import BenefitsHeader from "./components/BenefitsHeader";

import FAQS from "@/components/home/FAQS";
import Footer from "@/components/layout/footer";
import StartJourney from "@/components/StartJourney";
import Header from "@/components/layout/header/Header";
import AfterHero from "@/components/reusables/AfterHero";
import DomainSearch from "@/components/home/DomainSearch";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import Star from "./components/Star"
import Plan from './components/Plan'
import Neststandard from "./components/Neststandard";
import Workspace from "./components/Workspace"
import MoneyBack from "@/components/home/MoneyBack";
import WhyNest from "../hosting/components/WhyNest";
import Why from "./components/Why";
import Guarantee from "./components/Guarantee";
import Scroll from "./components/Scroll"
import SalesChat from "@/app/(cloud)/adobeplan/component/chat";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Unlimited Web Hosting in Nepal | Cloud Hosting & Servers",
  keywords:
    "web hosting in nepal, hosting in nepal, shared hosting in nepal, students hub hosting, developers hub hosting, corporate hub hosting, nest nepal hosting, cloud hosting, web host nepal, web hosting nepal, cheapest hosting in nepal, cheap hosting",
  description:
    "Buy best unlimited web hosting in Nepal with free Domain, SSL, cPanel, unlimited Space and bandwidth. 24x7 support, money back and 99.95% uptime guarantee.",
  alternates: {
    canonical: "web-hosting/",
  },

  openGraph: {
    title: "Buy Unlimited Web Hosting in Nepal | Cloud Hosting & Servers",
    description:
      "Buy best unlimited web hosting in Nepal with free Domain, SSL, cPanel, unlimited Space and bandwidth. 24x7 support, money back and 99.95% uptime guarantee.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "web-hosting/",
  },
};

function page() {
  return (
    <>
      <Header />
      <SEOScript />
      {/* <Hero /> */}
      <NewHero />
      <Star />
      {/* <AfterHero /> */}
      {/* <HostingPlans /> */}
      {/* <BenefitsOfWeb /> */}
      {/* <WeLoveHelping /> */}
      <SalesChat />
      <Plan />
      <Scroll />
      {/* <Comparison /> */}
      <Neststandard />
      <Guarantee />
      {/* <BenefitsHeader
        buttonTitle="Navigating The Perks"
        title1="Web Hosting"
        title2="with Nest Nepal"
        description="Seamlessly integrate web hosting solutions with Nest Nepal's services to empower
        your online presence, enhance operational productivity & benefit from our expert Support."
      /> */}
      <Workspace />
      {/* <BestNepaliHosting />
      <StandardOnAll /> */}
      {/* <DomainSearch /> */}
      {/* <MoneyBack />
      <Benefits /> */}
      {/* <PeoplesChoice /> */}
      {/* <StartJourney /> */}
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}

export default page;
