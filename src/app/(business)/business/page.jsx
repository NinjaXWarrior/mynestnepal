import Hero from "./components/Hero";
import FAQS from "./components/FAQS";
import WhatWeDo from "./components/WhatWeDo";
import BestPlan from "./components/BestPlan";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import OtherSimilar from "./components/OtherSimilar";
import WebHostingInNepal from "./components/WebHostingInNepal";
import CustomerHappiness from "./components/CustomerHappiness";

import DomainSearch from "@/components/home/DomainSearch";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import StartJourney from "@/components/StartJourney";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero";
import Testimonials from "@/components/home/Testimonials";
import Chat from "@/components/reusables/Chat";
import Guarantee from "@/components/reusables/Guarantee";
import Neststandard from "@/components/reusables/Neststandard";
import Plan from "./components/Plan";

import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Workspace from "./components/Workspace";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Best Hosting for Business in Nepal | Business Hosting - Nest Nepal",
  keywords:
    "hosting in nepal, nepal web hosting, web host nepal, web hosting in nepal, Web Hosting Nepal, free domain, nepal domain, best hosting in nepal,  best web hosting in nepal, web hosting services in nepal, reseller hosting, SSL security, reseller hosting, free hosting linux, web hosting company, litespeed hosting, best web hosting company in nepal, google workspace in nepal, g-suite in nepal, google workspace, Microsoft office 365, ms 365 in nepal, ms 365, microsoft 365 in nepal, zoho, zoho mail in nepal, zoho workplace, zoho workplace in nepal, wordpress hosting in nepal, cloud hosting in nepal, business hosting, cloud solutions, best hosting provider in nepal, hosting company in nepal, ecommerce hosting, email hosting, businesss solutions",
  description:
    "Explore top-tier hosting solutions for businesses and enterprises at Nest Nepal. Enhance your online presence with premium hosting customized for your business needs.",
  alternates: {
    canonical: "business/",
  },

  openGraph: {
    title: "Best Hosting for Business in Nepal | Business Hosting - Nest Nepal",
    description:
      "Explore top-tier hosting solutions for businesses and enterprises at Nest Nepal. Enhance your online presence with premium hosting customized for your business needs. Join Nest Nepal and enjoy reliable, secure, and personalized hosting services, where your success is our mission.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "business/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      {/* <Hero /> */}
      <NewHero />
      <Star />
      <BestPlan />
      <WebHostingInNepal />
      <Chat />

      <Testimonials />
      <Plan />
      <Neststandard />
      <Workspace />
      {/* <Guarantee /> */}
      {/* <WebHostingBenefit title={"Benefits of WordPress Hosting"} /> */}
      <Why />
      {/* <CustomerHappiness />
      <WhatWeDo />
      <BestPlan />
      <WebHostingInNepal />
      <DomainSearch />
      <OtherSimilar />
      <PeoplesChoice />
      <StartJourney /> */}
      <FAQS />
      <Footer />
    </>
  );
}
