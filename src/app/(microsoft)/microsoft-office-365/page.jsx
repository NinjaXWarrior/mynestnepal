import TopHeader from "@/components/TopHeader";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import WhyLtsc from "@/components/home/WhyLtsc";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import ComparisonTable1 from "@/components/reusables/ComparisonTable1";
import SecureSectionReusable from "@/components/reusables/SecureSectionReusable";
import Why from "@/components/reusables/Why";
import {
  ALL_PLANS,
  BILLING_CONFIGS,
  COMPARISON_SLUGS,
  HOSTING_TYPES,
  MICROSOFT_365_SECTIONS
} from "@/constants/comparisonValues";
import FAQS from "./components/FAQS";
import GradientWrapper from "./components/GradientWrapper";
import NewHero from "./components/NewHero";
import Plans from "./components/Plans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import MicrosoftFeatures from "./components/WorkSmart";
import microsoft365Data from "./constants/microsoft365.json";
import { Suspense } from "react";

const { tabsData, features1, features } = microsoft365Data;

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Microsoft 365 in Nepal | Official Microsoft Partner | Nest Nepal ",
  keywords:
    "microsoft partner in nepal, microsoft 365, ms 365, microsoft office 365, office 365 download, microsoft 365 business, install office 365, buy microsoft 365 in nepal, microsoft 365 nest nepal pricing, nest nepal office 365 subscription, nest nepal microsoft partner, microsoft partner kathmandu, office 365 online, microsoft office 365 business, office 365 nepal, activate office 365 free, office 365 business email, office outlook 365​, activate office 365​, buy office 365 business, download office 365 with product key​, microsoft office 365 partner​, microsoft 365 for enterprises in nepal, microsoft 365 cloud services for companies, microsoft 365 for remote teams, microsoft 365 licensing in nepal, buy microsoft 365 in nepal, microsoft 365 best price nepal, microsoft 365 yearly subscription nepal, microsoft 365 monthly subscription nepal, microsoft 365 nepal payment methods, microsoft 365 nepal reseller login, sign up for microsoft 365 nepal, cheapest microsoft 365 subscription nepal",
  description:
    "Buy Microsoft Office 365 in Nepal from Nest Nepal, an official Microsoft partner. Get genuine Microsoft 365 products and licenses with 24/7 expert support. ",
  alternates: {
    canonical: "microsoft-office-365/",
  },

  openGraph: {
    title: "Buy Microsoft 365 in Nepal – Official Microsoft Partner",
    description:
      "Looking for Microsoft 365 in Nepal? Buy authentic licenses with Nest Nepal, your Microsoft Partner for Office apps, Copilot, Power BI, and secure business tools.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "microsoft-office-365/",
  },
};

export default async function page() {
  return (
    <>
      <TopHeader />
      <GradientWrapper
        gradientUrl="/revamp/microsoft/microsoftgradient.webp"
        gradientClassName="opacity-45"
      >
        <Header />
        <SEOScript />
        <SEOSchema />
        <NewHero />
        <TrustedBy />
        <Suspense>
<<<<<<< HEAD

          <Plans />
=======
        <Plans />
>>>>>>> origin/basant
        </Suspense>
      </GradientWrapper>
      <WhyLtsc
        title="Maximize Efficiency with Advanced Professional Tools"
        tabsData={tabsData}
      />
      <Suspense>
        <ComparisonTable1
          baseMonthlyPrices={{
            starter: 400,
            growth: 800,
            babal: 1400,
            ultimate: 2400,
          }}
          featuredIndex={2}
          planInfo={ALL_PLANS.MICROSOFT_365}
          slugs={COMPARISON_SLUGS["microsoft-365"]}
          sections={MICROSOFT_365_SECTIONS}
          billingOptions={BILLING_CONFIGS["google-workspace"]}
        />
      </Suspense>
      <GradientWrapper gradientUrl="/revamp/microsoft/microsoftgradient.webp">
        <MicrosoftFeatures />

        <div className=" container my-10  2xl:my-16 space-y-8 ">
          <SecureSectionReusable
            badge={"Unlock Your Team Potential"}
            reverse={"flex-col lg:flex-row-reverse"}
            linkShow={false}
            list={features1}
            image={"/revamp/microsoft/backups.webp"}
            title={"All-in-One Microsoft 365 Apps for the Workplace"}
            content={
              "Microsoft 365 brings together essential office tools like Word, Excel, PowerPoint, Outlook, and many more to help your team create, collaborate, and communicate efficiently. Work from anywhere with seamless cloud access, real-time file sharing, and AI-powered assistance integrated across all your corporate devices."
            }
            whatsAppLink={
              "https://wa.me/9779841234567?text=Hello%20Nest%20Nepal,%20I%20would%20like%20to%20inquire%20about%20Microsoft%20365%20plans%20and%20pricing."
            }
          />

          <SecureSectionReusable
            badge={"Scalable License Management"}
            linkShow={false}
            list={features}
            image={"/revamp/microsoft/automated.webp"}
            title={"Scalable Plans Designed for Your Growing Team"}
            content={
              "Microsoft 365 offers flexible subscription plans designed to adapt as your business grows. Whether you are a startup, SME, or enterprise, you can easily scale users, features, and storage to match your evolving needs without disruption."
            }
            btnShow={true}
            btn_link={"#plans"}
            ctaText={"View Plans"}
          />
        </div>
        <PeoplesChoice bgImage="/revamp/microsoft/bggradient1.webp" />
        <Why />
        <FAQS />
      </GradientWrapper>
      <Footer />
    </>
  );
}
