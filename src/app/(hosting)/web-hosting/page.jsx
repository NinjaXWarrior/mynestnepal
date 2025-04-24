import Hero from "./components/Hero";
import SEOScript from "./components/SEOScript";
import SEOSchema from "./components/SEOSchema";
import Plan from "./components/Plan";
import Workspace from "./components/Workspace";
import Comparison from "./components/Comparison";
import HostingPlans from "./components/HostingPlans";

import FAQS from "@/components/home/FAQS";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Guarantee from "@/components/reusables/Guarantee";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Testimonials from "@/components/home/Testimonials";
import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import CompanyStats from "@/components/home/CompanyStats";
import Functionality from "./components/Functionality";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Unlimited Web Hosting in Nepal | Cloud Hosting & Servers",
  keywords:
    "web hosting in nepal, hosting in nepal, shared hosting in nepal, students hub hosting, developers hub hosting, corporate hub hosting, nest nepal hosting, cloud hosting, web host nepal, web hosting nepal, cheapest hosting in nepal, cheap hosting",
  description:
    "Buy best unlimited web hosting in Nepal with free Domain, SSL, cPanel, unlimited Space and bandwidth. 24x7 support, money back and 99.95% uptime guarantee.",
  alternates: {
    canonical: "web-hosting/",
  },

  openGraph: {
    title: "Buy Unlimited Web Hosting in Nepal | Cloud Hosting & Servers",
    description:
      "Buy best unlimited web hosting in Nepal with free Domain, SSL, cPanel, unlimited Space and bandwidth. 24x7 support, money back and 99.95% uptime guarantee.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "web-hosting/",
  },
};

function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <SEOSchema />
      <Hero />
      <Star />
      <HostingPlans />
      <Functionality />
      <Testimonials />
      <CustomizedSolution />
      <Comparison />
      {/* <Plan /> */}
      <TheNestStandard />
      <Workspace />
      <Guarantee />
      <WebHostingBenefit title={"Benefits of Web Hosting"} />
      <Why />
      <FAQS />
      <CompanyStats />
      <Footer />
    </>
  );
}

export default page;
