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

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Microsoft Office LTSC 2024 in Nepal - Best Reseller",
  keywords:
    "office ltsc 2024 in nepal, buy office ltsc in nepal, microsoft office ltsc reseller nepal, cheap office ltsc 2024 in nepal, authorized office ltsc reseller nepal, office ltsc professional plus nepal, office ltsc 2024 price nepal",
  description:
    "Buy Microsoft Office LTSC 2024 in Nepal at the best price from Nest Nepal. Get a secure, one-time purchase Office solution for your business with 24/7 Support.",
  alternates: {
    canonical: "microsoft-office-ltsc/",
  },

  openGraph: {
    title: "Buy Microsoft Office LTSC 2024 in Nepal - Best Reseller",
    description:
      "Buy Microsoft Office LTSC 2024 in Nepal at the best price from Nest Nepal. Get a secure, one-time purchase Office solution for your business with 24/7 Support.",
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
      <Plan />
      <CustomizedSolution />
      <Workspaces />
      <RecentBlogs />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
