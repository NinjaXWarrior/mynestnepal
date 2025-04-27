import FAQS from "./components/FAQS";
import Plans from "./components/Plans";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";

import Workspaces from "./components/Workspace";
import Plan from "./components/Plan";
import Testimonials from "@/components/home/Testimonials";
import RecentBlogs from "@/components/home/RecentBlogs";
import Functionality from "./components/Functionality";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Office LTSC with Nest Nepal | Authorized Microsoft Partner",
  keywords:
    "office ltsc in nepal, microsoft ltsc in nepal, microsoft ltsc pricing in nepal, office ltsc standard 2024 price in nepal, office ltsc professional 2024 price in nepal, microsoft ltsc pricing in nepal, buy microsoft ltsc in nepal, office ltsc price in nepal, office ltsc 2024 for mac in nepal, microsoft reseller in nepal, microsoft ltsc reseller in nepal, office reseller in nepal, microsoft product reseller in nepal, office subscription nepal, ltsc subscription nepal, offline suite, offline productivity tool, microsoft offline, office one-time purchase, one-time license office, no subscription office, office lifetime access, office offline access, single payment office, microsoft products, ltsc professional, ltsc standard for mac",
  description:
    "Are you searching for offline and secure Office applications for your business? Get Nest Nepal's Office LTSC today at an affordable starting price of Rs. 420.",
  alternates: {
    canonical: "microsoft-office-ltsc/",
  },

  openGraph: {
    title: "Buy Office LTSC with Nest Nepal | Authorized Microsoft Partner",
    description:
      "Are you searching for offline and secure Office applications for your business? Get Nest Nepal's Office LTSC today at an affordable starting price of Rs. 420.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "microsoft-office-ltsc/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <NewHero />
      <Star />
      <Plans />
      <Testimonials />
      {/* <Plan /> */}
      <Functionality />
      <CustomizedSolution />
      <Workspaces />
      <RecentBlogs />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
