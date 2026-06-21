import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import NewHero from "./components/NewHero";
import Plans from "./components/Plans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import TeamCollaboration from "./components/TeamCollaboration";
import ZohoAccordian from "./components/ZohoAccordian";
import ZohoCarousel from "./components/ZohoCarousel";
import ZohoComparison from "./components/ZohoComparison";
import ZohoTools from "./components/ZohoTools";
import DashboardCustomizer from "./components/DragableSection";
import { BillingCycleProvider } from "@/context/BillingCycleContext";
import { Suspense } from "react";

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
        background: "linear-gradient(0deg, rgba(245, 247, 215, 0.20) 0%, rgba(245, 247, 215, 0.20) 100%)"
      }}
    >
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
      <ZohoTools />
      <DashboardCustomizer />
      <ZohoAccordian />
      <Suspense>
        <ZohoComparison />
      </Suspense>
      <ZohoCarousel />
      <PeoplesChoice bgColor="#FDF6F2" />
      <Why containerClass="md:mb-0!" />
      <FAQS />

    </div>
  );
}
