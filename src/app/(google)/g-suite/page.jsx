import dynamic from "next/dynamic";
import Header from "@/components/layout/header/Header";
import TrustedBy from "@/components/home/TrustedBy";
import TopHeader from "@/components/TopHeader";
import NewHero from "./components/NewHero";
import Plans from "./components/Plans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import WorkspaceDemo from "./components/WorkspaceDemo";
import { Suspense } from "react";

const BusinessBenefits = dynamic(() => import("./components/BusinessBenefit"));
const Comparison = dynamic(() => import("./components/Comparison"));
const GoogleWorkspaceUI = dynamic(() => import("./components/GoogleWorkSpaceSection"));
const GoogleWorkspaceFeatures = dynamic(() => import("./components/GoogleWorkspaceFeatures"));
const WorkspacePlan = dynamic(() => import("./components/WorkspacePlan"));
const WorkAIComponent = dynamic(() => import("./components/WorkAIComponent"));
const PeoplesChoice = dynamic(() => import("@/components/home/PeoplesChoice"));
const Why = dynamic(() => import("@/components/reusables/Why"));
const FAQS = dynamic(() => import("./components/FAQS"));

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),
  title: " Buy Google Workspace (G-Suite) in Nepal - Best Reseller",
  keywords:
    "google workspace in nepal, gsuite in nepal, buy google workspace in nepal, buy gsuite in nepal, google workspace reseller in nepal, gsuite reseller in nepal, cheap google workspace in nepal, cheap gsuite in nepal, authorized gsuite reseller in nepal, authorized google workspace reseller in nepal",
  description:
    "Buy G-Suite in Nepal at Rs. 599 per month from Nest Nepal. Get your Google Workspace from Nepal's Best Reseller at an affordable price with 24/7 Support.",
  alternates: {
    canonical: "g-suite/",
  },
  openGraph: {
    title: "Buy Google WorkSpace (G-Suite) in Nepal - Best Reseller",
    description:
      "Buy G-Suite in Nepal at Rs. 599 per month from Nest Nepal. Get your Google WorkSpace from Nepal's Best Reseller at an affordable price with 24/7 Support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "g-suite/",
  },
};

export default async function page() {
  return (
    <div className="bg-[#EBF1FF]">
      <TopHeader />
      <Header />
      <SEOScript />
      <SEOSchema />
      <NewHero />
      <TrustedBy showBorder={false} />
      <Plans />
      <BusinessBenefits />
      <Suspense>
        <Comparison />
      </Suspense>
      <WorkspaceDemo />
      <GoogleWorkspaceUI />
      <GoogleWorkspaceFeatures />
      <WorkspacePlan />
      <WorkAIComponent />
      <PeoplesChoice />
      <Why />
      <FAQS />
    </div>
  );
}
