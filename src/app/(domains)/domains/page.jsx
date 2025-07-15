import FAQS from "./components/FAQS";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Workspace from "./components/Workspace";
import Hero from "./components/Hero";
import NewDomainName from "./components/NewDomainName";
import DomainRegistration from "./components/DomainRegistration";

import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import CompanyStats from "@/components/home/CompanyStats";
import Functionality from "./components/Functionality";
import NewHero from './components/NewHero'
export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title:
    "Domain Registration in Nepal | Secure Your .np & Global Domains | Nest Nepal",
  keywords:
    "register a domain, domain registration in nepal, domain registration, domain register, cheap domain registrar, domain in nepal",
  description:
    "Register your .np & global domains in Nepal. DNS and email management, quick approval, and reliable support are all included. Get started with Nest Nepal today!",
  alternates: {
    canonical: "domains/",
  },

  openGraph: {
    title:
      "Domain Registration in Nepal | Secure Your .np & Global Domains | Nest Nepal",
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
      {/* <Hero /> */}
      <NewDomainName />
      {/* <DomainRegistration /> */}
      <Functionality />
      <CustomizedSolution />
      <Workspace />
      <Why />
      <FAQS />
      <CompanyStats />
      <Footer />
    </>
  );
}
