import FAQS from "./components/FAQ";
import Hero from "./components/Hero";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Plan from "./components/Plan";
import Workspace from "./components/Workspace";
import HostingPlans from "./components/HostingPlans";
import Comparision from "./components/Comparison";

import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Guarantee from "@/components/reusables/Guarantee";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Managed Wordpress Hosting in Nepal - Nest Nepal",
  keywords:
    "wordpress hosting in nepal, wordpress host, cheapest hosting wordpress, wordpress web hosting, wordpress hosting nepal, cheap wordpress hosting, cloud hosting nepal",
  description:
    "Nest Nepal offers cheap & optimized wordpress cloud hosting in Nepal that is faster than ever included with free domain name, SSL & 99% guaranteed uptime.",
  alternates: {
    canonical: "wordpress-hosting-in-nepal/",
  },
  openGraph: {
    title: "Managed Wordpress Hosting in Nepal - Nest Nepal",
    description:
      "Nest Nepal offers cheap & optimized wordpress cloud hosting in Nepal that is faster than ever included with free domain name, SSL & 99% guaranteed uptime.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "wordpress-hosting-in-nepal/",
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
      <Plan />
      <TheNestStandard />
      <Workspace />
      <Guarantee />
      <WebHostingBenefit title={"Benefits of WordPress Hosting"} />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
