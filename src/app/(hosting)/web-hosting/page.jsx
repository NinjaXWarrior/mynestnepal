import Benefits from "./components/Benefits";
import BenefitsOfWeb from "./components/BenefitsOfWeb";
import BestNepaliHosting from "./components/BestNepaliHosting";
import Comparison from "./components/Comparison";
import HostingPlans from "./components/HostingPlans";
import FAQS from "@/components/home/FAQS";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import StandardOnAll from "./components/StandardOnAll";
import DomainSearch from "@/components/home/DomainSearch";
import WeLoveHelping from "@/components/reusables/WeLoveHelping";
import AfterHero from "@/components/reusables/AfterHero";
import SEOScript from "./components/SEOScript";
import Hero from "./components/Hero";
import BenefitsHeader from "./components/BenefitsHeader";
import StartJourney from "@/components/StartJourney";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";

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
      <Hero />
      <AfterHero />
      <HostingPlans />
      <BenefitsOfWeb />
      <WeLoveHelping />
      <Comparison />
      <BenefitsHeader />
      <BestNepaliHosting />
      <StandardOnAll />
      <DomainSearch />
      <Benefits />
      <PeoplesChoice />
      <StartJourney />
      <FAQS />
      <Footer />
    </>
  );
}

export default page;
