import Hero from "./components/Hero";
import OtherSimilar from "./components/OtherSimilar";
import WebHostingInNepal from "./components/WebHostingInNepal";
import FAQS from "./components/FAQS";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";

import DomainSearch from "@/components/home/DomainSearch";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import WhatWeDo from "./components/WhatWeDo";
import CustomerHappiness from "./components/CustomerHappiness";
import BestPlan from "./components/BestPlan";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Google WorkSpace (G-Suite) in Nepal - Best Reseller",
  keywords:
    "google workspace in nepal, gsuite in nepal, buy google workspace in nepal, buy gsuite in nepal, google workspace reseller in nepal, gsuite reseller in nepal, cheap google workspace in nepal, cheap gsuite in nepal, authorized gsuite reseller in nepal, authorized google workspace reseller in nepal",
  description:
    "Buy G-Suite in Nepal at Rs. 499 per month from Nest Nepal. Get your Google WorkSpace from Nepal's Best Reseller at an affordable price with 24/7 Support.",

  openGraph: {
    title: "Buy Google WorkSpace (G-Suite) in Nepal - Best Reseller",
    description:
      "Buy G-Suite in Nepal at Rs. 499 per month from Nest Nepal. Get your Google WorkSpace from Nepal's Best Reseller at an affordable price with 24/7 Support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      <SEOScript />
      <SEOSchema />
      <Hero />
      <CustomerHappiness />
      <WhatWeDo />
      <BestPlan />
      <WebHostingInNepal />
      <DomainSearch />
      <OtherSimilar />
      <PeoplesChoice />
      <FAQS />
    </>
  );
}
