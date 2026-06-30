import dynamic from "next/dynamic";
import Header from "@/components/layout/header/Header";
import TrustedBy from "@/components/home/TrustedBy";
import Why from "@/components/reusables/Why";
import NewHero from "./components/NewHero";
import Plans from "./components/Plans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import { BillingCycleProvider } from "@/context/BillingCycleContext";
import { Suspense } from "react";
import TopHeader from "@/components/TopHeader";

const TeamCollaboration = dynamic(() => import("./components/TeamCollaboration"));
const DashboardCustomizer = dynamic(() => import("./components/DragableSection"));
const ZohoTools = dynamic(() => import("./components/ZohoTools"));
const ZohoAccordian = dynamic(() => import("./components/ZohoAccordian"));
const ZohoComparison = dynamic(() => import("./components/ZohoComparison"));
const ZohoCarousel = dynamic(() => import("./components/ZohoCarousel"));
const PeoplesChoice = dynamic(() => import("@/components/home/PeoplesChoice"));
const FAQS = dynamic(() => import("./components/FAQS"));

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),
  title: "Buy Zoho Workplace in Nepal | Secure Business Mail | Nest Nepal",
  description:
    "Get Zoho Workplace in Nepal for secure business email, file sharing, and office editing. Run your team operations efficiently with 24/7 local support.",
  keywords:
    "Zoho workplace, Zoho workplace in nepal, zoho workplace in nepal, zoho workspace, zoho mail, zoho email in nepal, zoho drive, zoho workdrive, zoho connect, zoho cliq, Zoho docs, Zoho meetings, Zoho workdrive in nepal, zoho hosting, zoho hosting in nepal, zoho hosting nepal",
  alternates: {
    canonical: "zoho/",
  },
  openGraph: {
    title: "Buy Zoho Workplace in Nepal | Secure Business Mail | Nest Nepal",
    description:
      "Get Zoho Workplace in Nepal for secure business email, file sharing, and office editing. Run your team operations efficiently with 24/7 local support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho/",
  },
};

export default async function page() {
  return (
    <div
      style={{
        background:
          "linear-gradient(0deg, rgba(245, 247, 215, 0.20) 0%, rgba(245, 247, 215, 0.20) 100%)",
      }}
    >
      <TopHeader />
      <Header />
      <SEOScript />
      <SEOSchema />
      <NewHero />
      <TrustedBy />
      <BillingCycleProvider>
        <Suspense>
          <Plans />
        </Suspense>
      </BillingCycleProvider>
      <TeamCollaboration />
      <DashboardCustomizer />
      <ZohoTools />
      <ZohoAccordian />
      <Suspense>
        <ZohoComparison />
      </Suspense>
      <ZohoCarousel />
      <PeoplesChoice bgColor="#FDF6F2" showStats={true} statsColor="text-[#1B1B1B]" />
      <Why containerClass="md:mb-0!" />
      <FAQS />
    </div>
  );
}
