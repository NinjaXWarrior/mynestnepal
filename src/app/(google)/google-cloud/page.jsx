import { Suspense } from "react";
import FAQS from "./components/FAQS";
import WhatIsGCP from "./components/WhatIsGCP";
import GCPFeatures from "./components/GCPFeatures";

import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero";
import Workspaces from "./components/Workspace";
import Star from "@/components/reusables/Star";
import Testimonials from "@/components/home/Testimonials";
import Why from "@/components/reusables/Why";
import Functionality from "./components/Functionality";
import TrustedBy from "@/components/home/TrustedBy";
import ReviewTab from "@/components/reusables/ReviewTab";
import Plans from "./components/Plans";
import PeoplesChoice from "@/components/home/PeoplesChoice";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Google Cloud Authorized Partner in Nepal - Nest Nepal",
  keywords:
    "Google Cloud Console, Google Cloud Platform, Google Coud Console Services, Google Cloud, Google cloud resources, GCC Services in nepal, Google Cloud Console in Nepal, GCP in Nepal, Google Cloud Platform resources, Google Cloud Platform in Nepal, GCC in Nepal, GCC, GCP, Google Cloud Hosting in Nepal, Google Hosting, Google Cloud Hosting, Google Cloud Services in Nepal, Google Cloud Services, GCP for business, Google Cloud Console for business, best Google cloud console services in nepal, best gcp provider in nepal, best GCC provider in nepal, Google Cloud hosting in Nepal, Google cloud hosting, Google partner in nepal, google cloud company in nepal,best cloud service provider in nepal, cloud service provider, gcp nepal, gcp pricing, gcp cloud storage, cloud console",
  description:
    "Unlock the power of cloud management with Google Cloud Console in Nest Nepal. Optimize your online presence with reliable Google Cloud Platform resources.",
  alternates: {
    canonical: "google-cloud/",
  },

  openGraph: {
    title: "Google Cloud Authorized Partner in Nepal - Nest Nepal",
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
      <NewHero />
      {/* <Star /> */}
      <TrustedBy />
      {/* <ReviewTab /> */}
      <Suspense fallback={null}>
        <Plans />
      </Suspense>
      <WhatIsGCP />
      <Functionality />
      <PeoplesChoice />
      <Workspaces />
      <GCPFeatures />
      <Testimonials />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
