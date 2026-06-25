import FAQS from "./components/FAQS";
import NewDomainName from "./components/NewDomainName";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";

import TrustedBy from "@/components/home/TrustedBy";

import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import DomainKnowledgeSection from "./components/DomainKnowledge";
import CompareDomainPrices from "./components/DomainPrices";
import NewHero from './components/NewHero';
import SecureSection from "./components/SecureSection";
import WhyWork from "./components/WhyWork";
export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title:
    "Domain Registration in Nepal – Get Your Domain  | Nest Nepal",
  keywords:
    "register a domain, domain registration in nepal, domain registration, domain register, cheap domain registrar, domain in nepal",
  description:
    "Register your website domain name in Nepal easily with Nest Nepal, offering cheap global extensions, local payment options, and 24/7 expert local support.",
  alternates: {
    canonical: "domains/",
  },

  openGraph: {
    title:
      "Domain Registration in Nepal – Get Your Domain  | Nest Nepal",
    description:
      "Register your website domain name in Nepal easily with Nest Nepal, offering cheap global extensions, local payment options, and 24/7 expert local support.",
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

