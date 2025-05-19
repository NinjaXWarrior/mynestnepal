import FAQS from "./components/FAQS";
import WhatWeDo from "./components/WhatWeDo";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import WhyNest from "./components/WhyNest";
import NewHero from "./components/Hero";
import ImageCards from "./components/ImageCards";
import MigrationProcess from "./components/MigrationProcess";

import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import Guarantee from "@/components/reusables/Guarantee";
import Why from "@/components/reusables/Why";
import TrustedBy from "@/components/home/TrustedBy";
import Testimonials from "@/components/home/Testimonials";
import YourWebsite from "./components/YourWebsite";
import HowToMigrate from "./components/HowToMigrate";
import WeDoHosting from "./components/WeDoHosting";
import BestChoice from "./components/BestChoice";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Free Website Migration | Migrate a Site to Nest Nepal",
  keywords:
    "website migration, free website migration, website migration in nepal, website migration services in nepal, Transfer a wordpress website, move a site to another host, migrate wordpress website, transfer website to another host, Free WordPress Website Migration, Transfer a Site to another host",
  description:
    "Experience hassle-free website migration with Nest Nepal. Enjoy a smooth transfer of your site without any downtime, extra cost, and no data loss. Sign up now!",
  alternates: {
    canonical: "migrate-to-nest-nepal/",
  },

  openGraph: {
    title: "Free Website Migration | Migrate a Site to Nest Nepal",
    description:
      "Experience hassle-free website migration with Nest Nepal. Enjoy a smooth transfer of your site without any downtime, extra cost, and no data loss. Sign up now!",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "migrate-to-nest-nepal/",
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
      {/* <WhatWeDo /> */}
      <YourWebsite />
      <WeDoHosting />
      <ImageCards />
      {/* <MigrationProcess /> */}
      <HowToMigrate />
      {/* <WhyNest /> */}
      <BestChoice />
      <Guarantee />
      <Testimonials />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
