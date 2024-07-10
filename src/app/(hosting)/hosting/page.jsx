import CustomerHappiness from "@/app/(business)/business/components/CustomerHappiness";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import SEOScript from "./components/SEOScript";
import WhyNest from "./components/WhyNest";
import DomainSearch from "@/components/home/DomainSearch";
import PeoplesChoice from "@/components/layout/PeoplesChoice";
import FAQS from "./components/FAQS";
import OtherSimilar from "./components/OtherSimilar";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "High-Performance Hosting by Nest Nepal - Fast & Secure",
  description:
    "Elevate your online presence with Nest Nepal's premium web hosting services. Experience blazing-fast speeds, unwavering reliability, and top-notch security for your website.",
  keywords:
    "web hosting, fast hosting, reliable hosting, secure hosting, Nest Nepal hosting, website performance",

  openGraph: {
    title: "High-Performance Hosting by Nest Nepal - Fast & Secure",
    description:
      "Elevate your online presence with Nest Nepal's premium web hosting services. Experience blazing-fast speeds, unwavering reliability, and top-notch security for your website.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOScript />
      <Hero />
      <CustomerHappiness />
      <HostingPlans />
      <WhyNest />
      <DomainSearch />
      <OtherSimilar />
      <PeoplesChoice />
      <FAQS />
      <Footer />
    </>
  );
}
