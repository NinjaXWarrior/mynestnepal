import TrustedBy from "@/components/home/TrustedBy";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import FeaturesGrid from "./components/FeatureGrid";
import Functionality from "./components/Functionality";
import NewHero from "./components/NewHero";
import Plans from "./components/Plans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import NewHero from "./components/NewHero";
import ZiaSupercharge from "./components/ZiaSupercharge";
import DulyNoted from "./DulyNote";
import EmailSection from "./components/EmailSection";
import Workspace from "./components/Workspace";
import TopHeader from "@/components/TopHeader";
import GradientWrapper from "@/app/(microsoft)/microsoft-office-365/components/GradientWrapper";
import ZohoMailComparison from "./components/ZohoMailComparison";
import TeamCollaboration from "./components/TeamCollaboration";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Zoho Mail in Nepal | Authorized Reseller - Nest Nepal",
  description:
    "Buy Zoho Mail in Nepal at रु 149 per month from Nest Nepal. Get your Zoho Mail from Zoho Authorized Reseller in Nepal at an affordable price with 24/7 support.",
  keywords:
    "zoho mail, zoho email, local zoho support in nepal, zoho partner kathmandu, zoho mail pricing nepal, zoho mail plans nepal, nest nepal zoho mail, mail services nest nepal, zoho email subscription, zoho setup email, zoho mail domain, zoho mail sign up, zoho business mail, zoho mail alternatives, zoho mail download, zoho email pricing, zoho mail server, zoho mail service, zoho mail login inbox, zoho mail login support, download zoho mail for windows, zoho email configuration, zoho email subscription, zoho mail authorized reseller nepal, professional email services nepal, secure email hosting nepal, custom domain email nepal, email migration services nepal, nest nepal zoho services, zoho services in nepal, email for business in nepal,",
  alternates: {
    canonical: "zoho-mail/",
  },

  openGraph: {
    title: "Buy Zoho Mail in Nepal | Authorized Reseller - Nest Nepal",
    description:
      "Buy Zoho Mail in Nepal at रु 149 per month from Nest Nepal. Get your Zoho Mail from Zoho Authorized Reseller in Nepal at an affordable price with 24/7 support.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "zoho-mail/",
  },
};

export default async function page() {

  return (
    <>
      <TopHeader />
      <GradientWrapper gradientUrl="/revamp/zoho-mail/hero-bg.png" gradientClassName="opacity-100">
        <Header />
        <SEOScript />
        <SEOSchema />
        <NewHero />
        <TrustedBy />
      </GradientWrapper>
      <div className="space-y-8 ">
        <Plans />
        <TeamCollaboration />
        <DulyNoted />
        <ZohoMailComparison />
        <ZiaSupercharge />
        <EmailSection />
        <Workspace />
        <FeaturesGrid />
        <Why />
      </div>
      <FAQS />
      <Footer />
    </>
  );
}
