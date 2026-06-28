import Header from "@/components/layout/header/Header";
import FAQS from "./components/FAQS";
import NewHero from "./components/NewHero";
import SEOSchema from "./components/SEOSchema";
import WhoIs from "./components/WhoIs";

import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "WHOIS Lookup Nepal | Check Domain Information | Nest Nepal ",
  keywords:
    "whois lookup tool nepal, nepal domain whois, whois lookup nepal, whois lookup nest nepal",
  description:
    "Use Nest Nepal's free WHOIS domain lookup tool to quickly check domain availability, owner contact details, and other registration information.",
  alternates: {
    canonical: "whois/",
  },

  openGraph: {
    title: "WHOIS Lookup Nepal | Check Domain Information | Nest Nepal ",
    description:
      "Use Nest Nepal's free WHOIS domain lookup tool to quickly check domain availability, owner contact details, and other registration information.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "whois/",
  },
};

export default async function page() {
  return (
    <>
    <TopHeader/>
      <Header />
      <SEOSchema />
      <NewHero />
      <WhoIs />
      <Why />
      <FAQS />
      
    </>
  );
}
