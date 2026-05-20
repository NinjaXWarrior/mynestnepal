import FAQS from "./components/FAQS";
import NewDomainName from "./components/NewDomainName";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";

import AboutStats from "@/components/home/AboutStats";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import NewHero from './components/NewHero';
import WhyUs from "./components/WhyUs";
import SecureSection from "./components/SecureSection";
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
      <Header />
      <SEOSchema />
      <SEOScript />
      <NewHero />
      <TrustedBy />
      <NewDomainName />
      <AboutStats />
      <PeoplesChoice />
      <WhyUs />
      {/* <Functionality /> */}
      {/* <CustomizedSolution /> */}
      {/* <Workspace /> */}
      <SecureSection />
      <Why />
      <FAQS />
      {/* <CompanyStats /> */}
      <Footer />
    </>
  );
}
