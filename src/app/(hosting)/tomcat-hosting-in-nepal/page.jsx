import TailoredSolutions from "@/components/home/NewTailoredSolutions";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import Ratings from "@/components/home/Ratings";
import TrustedBy from "@/components/home/TrustedBy";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import DataCenter from "../web-hosting/components/DataCenter";
import HostingGrid from "../web-hosting/components/GridSection";
import Comparison from "./components/Comparison";
import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import NewHero from "./components/NewHero";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import { Suspense } from "react";
import CoreFeautures from "./components/CoreFeautures";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Tomcat Hosting in Nepal | Best Tomcat Hosting - Nest Nepal",
  keyword:
    "Tomcat Nepal, Java Hosting Nepal, Tomcat Hosting, Nepal Web Hosting, Tomcat Server, Java Tomcat Nepal, Tomcat VPS, Nepal Tomcat, Tomcat Cloud, Web Hosting Nepal, Tomcat Solutions, Tomcat Plans, Tomcat Services, Nepal Java Hosting, Tomcat Hosting Plan",
  description:
    "Buy Tomcat Hosting in Nepal from Nest Nepal and enjoy high-performance server capabilities. Get affordable prices and reliable service for your web applications.",
  alternates: {
    canonical: "tomcat-hosting-in-nepal/",
  },

  openGraph: {
    title: "Tomcat Hosting in Nepal | Best Tomcat Hosting - Nest Nepal",
    description:
      "Buy Tomcat Hosting in Nepal from Nest Nepal and enjoy high-performance server capabilities. Get affordable prices and reliable service for your web applications.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "tomcat-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
      <TopHeader />
      <Header />
      <SEOScript />
      <SEOSchema />
      <NewHero />
      <TrustedBy />
      <Ratings />
      <HostingPlans />
      <CoreFeautures />
      <Suspense>
      <Comparison />
      </Suspense>
      <TailoredSolutions />
      <DataCenter />
      <HostingGrid />
      <PeoplesChoice
        showStats={true}
        trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] "
        textClassName={"text-white!"}
        bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)"
      />
      <Why />
      <FAQS />

    </>
  );
}
