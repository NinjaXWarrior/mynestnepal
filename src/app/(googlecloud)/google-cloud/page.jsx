import AfterHero from "./components/AfterHero";
import Hero from "./components/Hero";
import FAQS from "./components/FAQS";
import ImageCards from "./components/ImageCards";
import WhatWeDo from "./components/WhatWeDo";
import WhatIsGCP from "./components/WhatIsGCP";
import GCPFeatures from "./components/GCPFeatures";

import PeoplesChoice from "@/components/layout/PeoplesChoice";
import DomainSearch from "@/components/home/DomainSearch";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import StartJourney from "@/components/StartJourney";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero"
import Workspaces from "./components/Workspace"
import Star from "@/components/reusables/Star";
import Guarantee from "@/components/reusables/Guarantee";
import Testimonials from "@/components/home/Testimonials";
import Why from "@/components/reusables/Why";
import Plan from "./components/Plan"
export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Managed Google Cloud Console in Nepal | GCP - Nest Nepal",
  keywords:
    "Google Cloud Console, Google Cloud Platform, Google Coud Console Services, Google Cloud, Google cloud resources, GCC Services in nepal, Google Cloud Console in Nepal, GCP in Nepal, Google Cloud Platform resources, Google Cloud Platform in Nepal, GCC in Nepal, GCC, GCP, Google Cloud Hosting in Nepal, Google Hosting, Google Cloud Hosting, Google Cloud Services in Nepal, Google Cloud Services, GCP for business, Google Cloud Console for business, best Google cloud console services in nepal, best gcp provider in nepal, best GCC provider in nepal, Google Cloud hosting in Nepal, Google cloud hosting, Google partner in nepal, google cloud company in nepal,best cloud service provider in nepal, cloud service provider, gcp nepal, gcp pricing, gcp cloud storage, cloud console",
  description:
    "Unlock the power of cloud management with Google Cloud Console in Nest Nepal. Optimize your online presence with reliable Google Cloud Platform resources.",
  alternates: {
    canonical: "google-cloud/",
  },

  openGraph: {
    title: "Managed Google Cloud Console in Nepal | GCP - Nest Nepal",
    description:
      "Unlock the power of cloud management with Google Cloud Console in Nest Nepal. Optimize your online presence with reliable Google Cloud Platform resources.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "google-cloud/",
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
      <Star />
      <WhatIsGCP />
      <Plan />
      <Workspaces />
      <GCPFeatures />
      <Guarantee />
      <Testimonials />
      <Why />
   
  
  
      {/* <AfterHero /> */}
      {/* <WhatWeDo />
      <ImageCards />
      <GCPFeatures />
      <DomainSearch />
      <PeoplesChoice />
      <StartJourney /> */}
      <FAQS />
      <Footer />
    </>
  );
}
