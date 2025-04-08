import FAQS from "./components/FAQS";
import HostingPlans from "./components/HostingPlans";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";

import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";
import NewHero from "./components/NewHero";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import Guarantee from "@/components/reusables/Guarantee";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Plan from "./components/Plan";
import Workspaces from "./components/Workspace";
import Testimonials from "@/components/home/Testimonials";
import NextHero from "./components/NextHero";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Nepal Based VPS Hosting | Fast & Affordable",
  keywords:
    "local server in nepal, local server, nepal based vps, vps in nepal, nepal based vps hosting, vps located in nepal",
  description:
    "Get High-Performance Nepal based VPS Hosting with all the scalability, power, and security. Get started in just Rs. 999 with local VPS hosting in Nepal.",
  alternates: {
    canonical: "nepal-based-vps-hosting/",
  },

  openGraph: {
    title: "Buy Nepal Based VPS Hosting | Fast & Affordable",
    description:
      "Get High-Performance Nepal based VPS Hosting with all the scalability, power, and security. Get started in just Rs. 999 with local VPS hosting in Nepal.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "nepal-based-vps-hosting/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      {/* <NewHero /> */}
      <NextHero />
      <Star />
      <HostingPlans />
      <Testimonials />
      <CustomizedSolution />
      <Plan />
      <TheNestStandard />
      <Workspaces />
      <Guarantee />
      <WebHostingBenefit title={"Benefits of Cloud Hosting"} />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
