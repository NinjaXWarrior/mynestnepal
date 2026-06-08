import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import Plans from "./components/Plans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import TeamCollaboration from "./components/TeamCollaboration";
import ZohoAccordian from "./components/ZohoAccordian";
import ZohoTools from "./components/ZohoTools";
import ZohoComparison from "./components/ZohoComparison";
import ZohoCarousel from "./components/ZohoCarousel";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Zoho Workplace | Zoho Authorized Reseller - Nest Nepal",
  description:
    "Buy Zoho Workplace in Nepal at Rs. 449 per month from Nest Nepal. Get your Zoho Workplace from an Authorized Reseller in Nepal at an affordable price with 24/7 support.",
  keywords:
    "Zoho workplace, zoho workplace in nepal, zoho workplace nepal, zoho workspace, zoho mail, zoho email in nepal, zoho drive, zoho workdrve, zoho connect, zoho cliq, Zoho docs, Zoho meetings, Zoho workdrive in nepal, zoho hosting, zoho hosting in nepal, zoho hosting nepal",
  alternates: {
    canonical: "zoho/",
  },

  openGraph: {
    title: "Buy Zoho Workplace | Zoho Authorized Reseller - Nest Nepal",
    description:
      "Buy Zoho Workplace in Nepal at Rs. 449 per month from Nest Nepal. Get your Zoho Workplace from an Authorized Reseller in Nepal at an affordable price with 24/7 support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <Hero />
      <TrustedBy />
      <Plans />
      <TeamCollaboration />
      <ZohoTools />
      {/* <NewWorkspace />
      <SecureSection />
      <Functionality />
      <CustomizedSolution />
      <Workspaces /> */}
      <ZohoAccordian />
      <ZohoComparison />
      <ZohoCarousel />
      <PeoplesChoice />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
