import React from "react";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import Toggler from "./components/Toggler";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";
import { Suspense } from "react";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero"
import Mission from "./components/Mission";
import OurClient from "./components/OurClient";

import OurTeam from "./components/OurTeam"
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import Testimonials from "@/components/home/Testimonials";
import NextHero from "./components/NextHero";
import Fuel from "./components/Fuel";
import Core from "./components/Core";
import Workspace from "./components/Workspace"

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "About Us - Discover the Story of Nest Nepal",
  keywords:
    "hosting in nepal, nepal web hosting, about us, about nest nepal, best web hosting nepal, Nest Nepal’s story, story of nest nepal",
  description:
    "Unveil the journey of Nest Nepal, your trusted host. Elevate Your Online Presence with the Best Web Hosting in Nepal",
  alternates: {
    canonical: "about/",
  },

  openGraph: {
    title: "About Us - Discover the Story of Nest Nepal",
    description:
      "Unveil the journey of Nest Nepal, your trusted host. Elevate Your Online Presence with the Best Web Hosting in Nepal",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "about/",
  },
};

const About = () => {
  return (
    <Suspense>
      <Header />
      <SEOScript />
      <SEOSchema />
      <NextHero />
      <Fuel />
      <Workspace />
      <Core />
      {/* <Hero /> */}
      {/* <NewHero />
      <Mission /> */}
      <OurClient />
      <Testimonials />
      <OurTeam />
      <Why />
      {/* <TrustedBy />
      <Toggler /> */}
      <FAQS />
      <Footer />
    </Suspense>
  );
};

export default About;
