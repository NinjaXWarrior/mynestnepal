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

  title: "Buy Microsoft Office 365 in Nepal | Trusted Microsoft Reseller",
  keywords:
    "office 365, microsoft 365, outlook 365, microsoft 365 office, office outlook 365, microsoft 365 pricing, mail 365, mail 365 outlook, microsoft outlook 365, microsoft office, email 365, windows 365, microsoft 365 email, microsoft 365 pricing, microsoft 365 business, buy microsoft office, microsoft products, microsoft 365 price in nepal, office 365 price in nepal, microsoft 365 reseller in nepal, Microsoft Office 365 in nepal, microsoft reseller in nepal",
  description:
    "Buy Microsoft Office 365 from a trustworthy Microsoft reseller in Nepal. Enjoy genuine software and top-notch support for your productivity requirements.",
  alternates: {
    canonical: "microsoft-office-365/",
  },

  openGraph: {
    title: "Buy Microsoft Office 365 in Nepal | Trusted Microsoft Reseller",
    description:
      "Buy Microsoft Office 365 from a trustworthy Microsoft reseller in Nepal. Enjoy genuine software and top-notch support for your productivity requirements.",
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
