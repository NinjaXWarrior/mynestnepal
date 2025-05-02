import FAQS from "./components/FAQS";
import Hero from "./components/Hero";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Plan from "./components/Plan";
import Workspaces from "./components/Workspace";
import HostingPlans from "./components/HostingPlans";
import Comparision from "./components/Comparison";

import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import Guarantee from "@/components/reusables/Guarantee";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Functionality from "./components/Functionality";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Cloud Hosting in Nepal | Managed Cloud Host - Nest Nepal",
  keywords:
    "cloud hosting in nepal, cloud host, cheapest hosting cloud, cloud web hosting, cloud hosting nepal, cheap cloud hosting, cloud hosting nepal",
  description:
    "Get the best and fastest cloud hosting in Nepal at an affordable. Enjoy free domain name, SSL certification, and 99% guaranteed uptime with each purchase.",
  alternates: {
    canonical: "cloud-hosting/",
  },

  openGraph: {
    title: "Cloud Hosting in Nepal | Managed Cloud Host - Nest Nepal",
    description:
      "Get the best and fastest cloud hosting in Nepal at an affordable. Enjoy free domain name, SSL certification, and 99% guaranteed uptime with each purchase.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "cloud-hosting/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <Hero />
      <Star />
      <HostingPlans />
      <Testimonials />
      <CustomizedSolution />
      <Comparision />
      {/* <Plan /> */}
      <Functionality />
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
