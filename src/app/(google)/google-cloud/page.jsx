import "@/app/(google)/g-suite/components/NewHero.css";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";

import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import TopHeader from "@/components/TopHeader";
import FAQS from "./components/FAQS";
import Functionality from "./components/Functionality";
import GoogleManagedServices from "./components/GoogleCloudServices";
import NewHero from "./components/NewHero";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Workspaces from "./components/Workspace";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Google Cloud Console in Nepal - Cloud Solutions | Nest Nepal",
  keywords:
    "Google Cloud Console, Google Cloud Platform, Google Coud Console Services, Google Cloud, Google cloud resources, GCC Services in nepal, Google Cloud Console in Nepal, GCP in Nepal, Google Cloud Platform resources, Google Cloud Platform in Nepal, GCC in Nepal, GCC, GCP, Google Cloud Hosting in Nepal, Google Hosting, Google Cloud Hosting, Google Cloud Services in Nepal, Google Cloud Services, GCP for business, Google Cloud Console for business, best Google cloud console services in nepal, best gcp provider in nepal, best GCC provider in nepal, Google Cloud hosting in Nepal, Google cloud hosting, Google partner in nepal, google cloud company in nepal,best cloud service provider in nepal, cloud service provider, gcp nepal, gcp pricing, gcp cloud storage, cloud console",
  description:
    "Manage scalable cloud infrastructure with Google Cloud Console in Nepal and deploy secure Cloud Platform solutions with 24/7 local support from Nest Nepal",
  alternates: {
    canonical: "google-cloud/",
  },

  openGraph: {
    title: "Google Cloud Console in Nepal - Cloud Solutions | Nest Nepal",
    description:
      "Manage scalable cloud infrastructure with Google Cloud Console in Nepal and deploy secure Cloud Platform solutions with 24/7 local support from Nest Nepal",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "google-cloud/",
  },
};

export default async function page() {
  return (
    <div className="bg-[#EBF1FF]">
      <TopHeader />
      <Header />
      <SEOSchema />
      <SEOScript />
      <NewHero />
      <TrustedBy />
      <GoogleManagedServices />
      <Functionality />
      <Workspaces />
      <PeoplesChoice />
      <Why />
      <FAQS />
      
   </div>  );
}
