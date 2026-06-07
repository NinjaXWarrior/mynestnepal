import AWSFeatures from "./components/AWSFeatures";
import FAQS from "./components/FAQS";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import WhatAreAWS from "./components/WhatAreAWS";
import Workspace from "./components/Workspace";

import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import Testimonials from "@/components/home/Testimonials";
import Why from "@/components/reusables/Why";
import TrustedBy from "@/components/home/TrustedBy";
import Functionality from "./components/Functionality";
import NewHero from "./components/NewHero";
import AWSProduct from "./components/AWSProduct";
import TextMarquee from "./components/TextMarquee";
import WhyChoose from "./components/WhyChoose";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import AWSManagedServices from "./components/AWSManagedServices";
import TopHeader from "@/components/TopHeader";
import GradientWrapper from "@/app/(microsoft)/microsoft-office-365/components/GradientWrapper";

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
      <GradientWrapper gradientUrl="/revamp/aws/bg.jpg" gradientClassName="opacity-50!  " >
        <TopHeader />
        <Header />
        <SEOSchema />
        <SEOScript />
        <NewHero />
        <TrustedBy />
        {/* <TextMarquee /> */}
        {/* <WhyChoose /> */}
        {/* <WhatAreAWS /> */}
        <AWSManagedServices />
        <Functionality />
        <Workspace />
        <AWSProduct />
        <AWSFeatures />
        <PeoplesChoice />
        <Why />
        <FAQS />
        <Footer />
      </GradientWrapper>
    </>
  );
}
