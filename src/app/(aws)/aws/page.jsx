import Hero from "./components/Hero";
import FAQS from "./components/FAQS";
import WhatWeDo from "./components/WhatWeDo";
import SEOSchema from "./components/SEOSchema";
import AfterHero from "./components/AfterHero";
import SEOScript from "./components/SEOScript";
import ImageCards from "./components/ImageCards";
import WhatAreAWS from "./components/WhatAreAWS";
import AWSFeatures from "./components/AWSFeatures";

import DomainSearch from "@/components/home/DomainSearch";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import StartJourney from "@/components/StartJourney";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero";
import Star from "@/components/reusables/Star";
import Plan from "./components/Plan";
import Workspace from "./components/Workspace";
import Guarantee from "@/components/reusables/Guarantee";
import Testimonials from "@/components/home/Testimonials";
import Why from "@/components/reusables/Why";
import TrustedBy from "@/components/home/TrustedBy";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Managed AWS Services  in Nepal | AWS Cloud Hosting - Nest Nepal",
  keywords:
    "AWS hosting, AWS web hosting,AWS unlimited  web host,AWS unlimited shared hosting, Amazon web service hosting nepal, aws hosting in nepal, Amazon cloud hosting nepal, aws services in nepal, aws cloud infrastructure service, aws database migration service, managed aws services, aws website hosting, aws service provider in nepal, aws nepal, amazon web service nepal, Amazon vps hosting, Amazon vps hosting pricing, Aws web hosting cost, Amazon server hosting price, Aws web hosting pricing, Amazon aws cloud hosting, host a website on aws, host static website on aws, Aws hosting plans, Aws vps hosting price, Aws web hosting plans, aws dedicated hosts, Amazon cloud web hosting cost, Aws hosting package, Amazon cloud hosting plans, Web hosting aws cost, Amazon web services hosting plans, Nepal amazon, Amazon vps plan, Is amazon available in nepal, amazon ec2, aws lambda, amazon s3 bucket, amazon rds, amazon dynamodb, elastic beanstalk, IAM",
  description:
    "Explore top-notch Managed AWS Services in Nepal with Nest Nepal. Elevate online presence with AWS Cloud Hosting solutions to meet your business needs.",
  alternates: {
    canonical: "aws/",
  },

  openGraph: {
    title: "Managed AWS Services  in Nepal | AWS Cloud Hosting - Nest Nepal",
    description:
      "Explore top-notch Managed AWS Services in Nepal with Nest Nepal. Elevate online presence with AWS Cloud Hosting solutions to meet your business needs.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "aws/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOSchema />
      <SEOScript />
      {/* <Hero /> */}
      <NewHero />
      <TrustedBy />
      {/* <Star /> */}
      {/* <AfterHero /> */}
      <WhatAreAWS />
      <Plan />
      <Workspace />
      <AWSFeatures />
      {/* <Guarantee /> */}
      <Testimonials />
      <Why />

      {/* <WhatWeDo />
      <ImageCards />
      <AWSFeatures />
      <DomainSearch />
      <PeoplesChoice />
      <StartJourney /> */}
      <FAQS />
      <Footer />
    </>
  );
}
