import FAQS from "./components/FAQS";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";

import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Guarantee from "@/components/reusables/Guarantee";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Blogs from "@/components/reusables/Blogs";

import Workspaces from "./components/Workspace";
import Plan from "./components/Plan";
import TrustedBy from "@/components/home/TrustedBy";
import Plans from "./components/Plans";
import OfficePlan from "./components/OfficePlan";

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
      {/* <Plan /> */}
      <OfficePlan />
      <CustomizedSolution />
      <Workspaces />
      {/* <Blogs /> */}
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
