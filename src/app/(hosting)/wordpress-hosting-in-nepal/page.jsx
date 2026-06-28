import PeoplesChoice from "@/components/home/PeoplesChoice";
import Ratings from "@/components/home/Ratings";
import TrustedBy from "@/components/home/TrustedBy";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import DataCenter from "./components/DataCenter";
import HostingGrid from "./components/GridSection";
import Comparision from "./components/Comparison";
import FAQS from "./components/FAQ";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import TailoredSolutions from "./components/NewTailored";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import { Suspense } from "react";
import CoreFeautures from "./components/CoreFeautures";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title:
    "WordPress Hosting in Nepal | Fast, Secure & Managed | Nest Nepal",
  keywords:
    "wordpress hosting in nepal, wordpress hosting kathmandu, wordpress hosting nest nepal, best wordpress hosting nepal, fastest wordpress hosting nepal, managed wordpress hosting nepal, optimised wordpress hosting nepal, best wordpress hosting for ecommerce nepal, woocommerce hosting nepal, professional wordpress hosting in nepal, wordpress business hosting nepal, cheapest wordpress hosting in nepal, wordpress hosting nepal price, buy wordpress hosting in nepal, cheap domain and wordpress hosting in nepal, affordable wordpress hosting nepal, wordpress hosting support in nepal, wordpress migration service nepal, nest nepal support wordpress hosting, 24/7 wordpress hosting nepal, cloud wordpress hosting nepal, wordpress vps hosting nepal, best cloud hosting for wordpress nepal, nest nepal cloud hosting, wordpress domain hosting nepal, wordpress hosting plans nepal, wordpress blog hosting nepal, wordpress reseller hosting nepal, best shared hosting for wordpress nepal, web hosting for wordpress in nepal, migrate wordpress from one host to another, wordpress hosting with free ssl, wordpress hosting with cpanel",
  description:
    "Get fast, secure, and fully managed WordPress hosting in Nepal with free SSL, daily backups, and 24/7 local support. Free migration included",
  alternates: {
    canonical: "wordpress-hosting-in-nepal/",
  },
  openGraph: {
    title:
      "WordPress Hosting in Nepal | Fast, Secure & Managed | Nest Nepal",
    description:
      "Get fast, secure, and fully managed WordPress hosting in Nepal with free SSL, daily backups, and 24/7 local support. Free migration included.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "wordpress-hosting-in-nepal/",
  },
};

const page = () => {
  return (
    <div>
      <TopHeader />
      <Header />
      <SEOSchema />
      <SEOScript />
      <Hero />
      <TrustedBy />
      <Ratings />
      <HostingPlans />
      <CoreFeautures />
      <Suspense>
        <Comparision />
      </Suspense>
      <TailoredSolutions />
      <DataCenter />
      <HostingGrid />
      <PeoplesChoice showStats={true} trustedText="white" padding="py-18 mb-12 bg-[radial-gradient(186.47%_128.92%_at_50%_50%,#0953A8_0%,#042142_100%)] " textClassName={"text-white!"} bgImage="radial-gradient(186.47% 128.92% at 50% 50%, #0953A8 0%, #042142 100%)" />
      <Why />
      <FAQS />

    </div>
  );
};

export default page;
