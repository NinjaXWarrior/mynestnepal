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
      <Header />
      <SEOScript />
      <SEOSchema />
      <NewHero />
      <TrustedBy />

      <Plans />
      <WhyLtsc
        title="Find solutions for putting your ideas into action"
        tabsData={tabsData}
      />
      <GradientWrapper>
        <MicrosoftFeatures />

        <div className=" container my-16  2xl:my-28 space-y-8">
          <SecureSectionReusable
            reverse={"flex-col lg:flex-row-reverse"}
            linkShow={false}
            list={features1}
            image={"/revamp/microsoft/backups.webp"}
            title={"All-in-One Microsoft 365 Apps for Modern Work "}
            content={
              " Microsoft 365 brings together essential productivity tools like Word, Excel, PowerPoint, Outlook, and OneNote to help your team create, collaborate, and communicate efficiently. Work smarter from anywhere with seamless cloud access, real-time file sharing, and AI-powered assistance integrated across all your corporate devices."
            }
            whatsAppLink={"https://wa.me/9779841234567?text=Hello%20Nest%20Nepal,%20I%20would%20like%20to%20inquire%20about%20Microsoft%20365%20plans%20and%20pricing."}
          />
          <SecureSectionReusable
            linkShow={false}
            list={features}
            image={"/revamp/microsoft/automated.webp"}
            title={"Scalable Plans Tailored to Your Growing Team"}
            content={
              "Microsoft 365 offers flexible subscription plans designed to adapt as your business grows. Whether you are a startup, SME, or enterprise, you can easily scale users, features, and storage to match your evolving needs without disruption."
            }
            whatsAppLink={"https://wa.me/9779841234567?text=Hello%20Nest%20Nepal,%20I%20would%20like%20to%20inquire%20about%20Microsoft%20365%20plans%20and%20pricing."}
          />
        </div>
        <PeoplesChoice />
        <Why />
        <FAQS />
      </GradientWrapper>
      
      <Footer />
    </>
  );
}
