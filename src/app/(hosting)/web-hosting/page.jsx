import FAQS from "@/components/home/FAQS";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import BenefitsOfWeb from "./components/BenefitsOfWeb";
import BestNepaliHosting from "./components/BestNepaliHosting";
import Comparision from "./components/Comparision";
import HostingPlans from "./components/HostingPlans";
import StandardOnAll from "./components/StandardOnAll";
import NewHero from "./components/NewHero";
import DomainSearch from "@/components/home/DomainSearch";
import WhyNest from "./components/WhyNest";
import Benefits from "./components/Benefits";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import AfterHero from "@/components/reusables/AfterHero";
import SEOScript from "./components/SEOScript";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Unlimited Web Hosting in Nepal | Cloud Hosting & Servers",
  keywords:
    "web hosting in nepal, hosting in nepal, shared hosting in nepal, students hub hosting, developers hub hosting, corporate hub hosting, nest nepal hosting, cloud hosting, web host nepal, web hosting nepal, cheapest hosting in nepal, cheap hosting",
  description:
    "Buy best unlimited web hosting in Nepal with free Domain, SSL, cPanel, unlimited Space and bandwidth. 24x7 support, money back and 99.95% uptime guarantee.",

  openGraph: {
    title: "Buy Unlimited Web Hosting in Nepal | Cloud Hosting & Servers",
    description:
      "Buy best unlimited web hosting in Nepal with free Domain, SSL, cPanel, unlimited Space and bandwidth. 24x7 support, money back and 99.95% uptime guarantee.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

function page() {
  return (
    <>
      <SEOScript />
      <NewHero />
      <AfterHero />
      <HostingPlans />
      <BenefitsOfWeb />
      <WeLoveHelping />
      <Comparision />
      <Benefits />
      <BestNepaliHosting />
      <StandardOnAll />
      {/* <WhyNest /> */}
      <DomainSearch />
      <PeoplesChoice />
      <FAQS />
    </>
  );
}

export default page;
