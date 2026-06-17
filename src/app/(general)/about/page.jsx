import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import { Suspense } from "react";
import OurClient from "./components/OurClient";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";

import TopHeader from "@/components/TopHeader";
import AboutStats from "@/components/home/AboutStats";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import Ratings from "@/components/home/Ratings";
import Why from "@/components/reusables/Why";
import AboutWeWork from "./components/AboutWeWork";
import Core from "./components/Core";
import FAQS from "./components/FAQS";
import NextHero from "./components/NextHero";
import Banner from "./components/CTA";
import OurTeam from "./OutTeam";
import Journey from "./components/Journey";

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
      <TopHeader />
      <Header />
      <SEOScript />
      <SEOSchema />
      <NextHero />
      <Ratings />
      <Banner />
      {/* <AboutStats /> */}
      <AboutWeWork />
      <Core />
      <Journey />
      <OurClient />
      <PeoplesChoice trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <OurTeam />
      {/* <Testimonials /> */}
      {/* <OurTeam /> */}
      <Why />
      <FAQS />
      <Footer />
    </Suspense>
  );
};

export default About;
