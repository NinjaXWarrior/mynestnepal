import FAQS from "./components/FAQS";
import NewDomainName from "./components/NewDomainName";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";

import TrustedBy from "@/components/home/TrustedBy";

import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import NewHero from './components/NewHero';
import SecureSection from "./components/SecureSection";
import WhyUs from "./components/WhyUs";
import DomainKnowledgeSection from "./components/DomainKnowledge";
import TailoredSolutions from "@/components/home/NewTailoredSolutions";
import CompareDomainPrices from "./components/DomainPrices";
import WhyWork from "./components/WhyWork";
export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title:
    "Domain Registration in Nepal | Secure Your .np & Global Domains",
  keywords:
    "register a domain, domain registration in nepal, domain registration, domain register, cheap domain registrar, domain in nepal",
  description:
    "Register your .np & global domains in Nepal. DNS and email management, quick approval, and reliable support are all included. Get started with Nest Nepal today!",
  alternates: {
    canonical: "domains/",
  },

  openGraph: {
    title:
      "Domain Registration in Nepal | Secure Your .np & Global Domains",
    description:
      "Register your .np & global domains in Nepal. DNS and email management, quick approval, and reliable support are all included. Get started with Nest Nepal today!",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "domains/",
  },
};

export default async function page() {
  return (
    <>
    <TopHeader/>
      <Header />
      <SEOSchema />
      <SEOScript />
      <NewHero />
      <TrustedBy />
      <NewDomainName />

      <CompareDomainPrices/>
      <WhyWork/>
      <SecureSection />
      <DomainKnowledgeSection/>
      <Why />
      <FAQS />
      {/* <CompanyStats /> */}
      
    </>
  );
}

