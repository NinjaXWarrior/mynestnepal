import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";

import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import NewHero from "./components/NewHero";
import Plans from "./components/Plans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Workspaces from "./components/Workspace";
import WorkspaceCarousel from "./components/WorkSpaceCarousel";
import WorkspacePlan from "./components/WorkspacePlan";
import Comparison from "./components/Comparison";
import WorkspaceSegment from "./components/WorkSpaceSegment";
import WorkAIComponent from "./components/WorkAIComponent";
import GoogleWorkSpaceSection from "./components/GoogleWorkSpaceSection";
import WorkspaceProducts from "./components/WorkspaceProducts";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Google WorkSpace (G-Suite) in Nepal - Best Reseller",
  keywords:
    "google workspace in nepal, gsuite in nepal, buy google workspace in nepal, buy gsuite in nepal, google workspace reseller in nepal, gsuite reseller in nepal, cheap google workspace in nepal, cheap gsuite in nepal, authorized gsuite reseller in nepal, authorized google workspace reseller in nepal",
  description:
    "Buy G-Suite in Nepal at Rs. 499 per month from Nest Nepal. Get your Google WorkSpace from Nepal's Best Reseller at an affordable price with 24/7 Support.",
  alternates: {
    canonical: "g-suite/",
  },

  openGraph: {
    title: "Buy Google WorkSpace (G-Suite) in Nepal - Best Reseller",
    description:
      "Buy G-Suite in Nepal at Rs. 499 per month from Nest Nepal. Get your Google WorkSpace from Nepal's Best Reseller at an affordable price with 24/7 Support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "g-suite/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <NewHero />
      <TrustedBy />
      <Plans />
      <WorkspacePlan />
      <GoogleWorkSpaceSection />
      <WorkspaceProducts />
      <Comparison/>
      {/* <WorkspaceCarousel /> */}
      {/* <Workspaces /> */}
      <WorkspaceSegment />
      <WorkAIComponent />
      <PeoplesChoice />
      <Why />
      <FAQS />
      
    </>
  );
}
