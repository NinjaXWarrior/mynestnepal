import PeoplesChoice from "@/components/home/PeoplesChoice";
import TrustedBy from "@/components/home/TrustedBy";
import WhyLtsc from "@/components/home/WhyLtsc";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import SecureSectionReusable from "@/components/reusables/SecureSectionReusable";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import GradientWrapper from "./components/GradientWrapper";
import NewHero from "./components/NewHero";
import Plans from "./components/Plans";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import MicrosoftFeatures from "./components/WorkSmart";
import microsoft365Data from "./constants/microsoft365.json";
import MicrosoftComparison from "./components/MicrosoftComparison";
import TopHeader from "@/components/TopHeader";
import ComparisonTable1 from "@/components/reusables/ComparisonTable1";
import {
  ALL_PLANS,
  BILLING_CONFIGS,
  COMPARISON_SLUGS,
  HOSTING_TYPES,
  WEB_SECTIONS,
} from "@/constants/comparisonValues";
import { MICROSOFT_365_SECTIONS } from "@/constants/comparisonValues";

const { tabsData, features1, features } = microsoft365Data;

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Microsoft 365 in Nepal – Official Microsoft Partner",
  keywords:
    "microsoft partner in nepal, microsoft 365, ms 365, microsoft office 365, office 365 download, microsoft 365 business, install office 365, buy microsoft 365 in nepal, microsoft 365 nest nepal pricing, nest nepal office 365 subscription, nest nepal microsoft partner, microsoft partner kathmandu, office 365 online, microsoft office 365 business, office 365 nepal, activate office 365 free, office 365 business email, office outlook 365​, activate office 365​, buy office 365 business, download office 365 with product key​, microsoft office 365 partner​, microsoft 365 for enterprises in nepal, microsoft 365 cloud services for companies, microsoft 365 for remote teams, microsoft 365 licensing in nepal, buy microsoft 365 in nepal, microsoft 365 best price nepal, microsoft 365 yearly subscription nepal, microsoft 365 monthly subscription nepal, microsoft 365 nepal payment methods, microsoft 365 nepal reseller login, sign up for microsoft 365 nepal, cheapest microsoft 365 subscription nepal",
  description:
    "Looking for Microsoft 365 in Nepal? Buy authentic licenses with Nest Nepal, your Microsoft Partner for Office apps, Copilot, Power BI, and secure business tools.",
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
        <Plans />
      </GradientWrapper>
      <WhyLtsc
        title=" Transform Teams with Smarter Productivity "
        tabsData={tabsData}
      />
      {/* <MicrosoftComparison /> */}
      <ComparisonTable1
        baseMonthlyPrices={{
          starter: 400,
          growth: 800,
          babal: 1400,
          ultimate: 2400,
        }}
        hostingType={HOSTING_TYPES["hostingaccount"]}
        featuredIndex={2}
        planInfo={ALL_PLANS.MICROSOFT_365}
        slugs={COMPARISON_SLUGS["microsoft-365"]}
        sections={MICROSOFT_365_SECTIONS}
        billingOptions={BILLING_CONFIGS["google-workspace"]}
      />
      <GradientWrapper gradientUrl="/revamp/microsoft/microsoftgradient.webp">
        <MicrosoftFeatures />

        <div className=" container my-10  2xl:my-16 space-y-8 ">
          <SecureSectionReusable
            badge={"Unlock Your Productivity Potential "}
            reverse={"flex-col lg:flex-row-reverse"}
            linkShow={false}
            list={features1}
            image={"/revamp/microsoft/backups.webp"}
            title={"All-in-One Microsoft 365 Apps for Modern Work "}
            content={
              " Microsoft Office 365 offers a suite of powerful applications designed for every professional need, including Word, Excel, PowerPoint, Outlook, and OneNote. These tools make work flow seamlessly, allowing you to create, edit, and collaborate on documents, spreadsheets, presentations, and emails."
            }
            whatsAppLink={
              "https://wa.me/9779841234567?text=Hello%20Nest%20Nepal,%20I%20would%20like%20to%20inquire%20about%20Microsoft%20365%20plans%20and%20pricing."
            }

          />
          <SecureSectionReusable
            badge={"Scalable License Management "}

            linkShow={false}
            list={features}
            image={"/revamp/microsoft/automated.webp"}
            title={"Scalable Plans Tailored to Your Growing Team"}
            content={
              "Office 365 offers plans that allow you to adjust your subscription to best fit your organization's needs. Whether it's a small business or a large enterprise, you can easily modify your plan as your team grows, ensuring you always have the right tools for your business."
            }
            whatsAppLink={
              "https://wa.me/9779841234567?text=Hello%20Nest%20Nepal,%20I%20would%20like%20to%20inquire%20about%20Microsoft%20365%20plans%20and%20pricing."
            }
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
