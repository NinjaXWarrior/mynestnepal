import FAQS from "./components/FAQS";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero";
import Header from "@/components/layout/header/Header";
import Workspace from "./components/Workspace";
import DomainNames from "./components/DomainNames";
import DomainRegistration from "./components/DomainRegistration";
import Why from "@/components/reusables/Why";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import CompanyStats from "@/components/home/CompanyStats";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Domain Registration in Nepal | Buy Domains | Nest Nepal",
  keywords:
    "register a domain, domain registration in nepal, domain registration, domain register, cheap domain registrar, domain in nepal",
  description:
    "Domain Registration in Nepal now becomes easy at Nepal's best web hosting and Domain Registration Company. Get your Domain registration service today at Nest Nepal.",
  alternates: {
    canonical: "domains/",
  },

  openGraph: {
    title: "Domain Registration in Nepal | Buy Domains | Nest Nepal",
    description:
      "Domain Registration in Nepal now becomes easy at Nepal's best web hosting and Domain Registration Company. Get your Domain registration service today at Nest Nepal.",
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
      <DomainNames />
      <DomainRegistration />
      <CustomizedSolution />
      <Workspace />
      <Why />
      <FAQS />
      <CompanyStats />
      <Footer />
    </>
  );
}
