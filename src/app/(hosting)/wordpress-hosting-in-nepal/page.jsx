import React from "react";
import Hero from "./components/Hero";
import Star from "@/components/reusables/Star";
import HostingPlans from "./components/HostingPlans";
import Functionality from "./components/Functionality";
import Testimonials from "@/components/home/Testimonials";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Comparision from "./components/Comparison";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import Workspace from "./components/Workspace";
// import WebHostingBenefit from "@/components/reusables/WebHostingBenefit";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQ";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import WebBenefit from "@/components/reusables/WebBenefit";
import Guarantee from "@/components/reusables/Guarantee";
import TrustedBy from "@/components/home/TrustedBy";
import PeoplesChoice from "@/components/home/PeoplesChoice";
import AboutStats from "@/components/home/AboutStats";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title:
    "Managed WordPress Hosting in Nepal | Grow Your eCommerce | Nest Nepal",
  keywords:
    "wordpress hosting in nepal, wordpress hosting kathmandu, wordpress hosting nest nepal, best wordpress hosting nepal, fastest wordpress hosting nepal, managed wordpress hosting nepal, optimised wordpress hosting nepal, best wordpress hosting for ecommerce nepal, woocommerce hosting nepal, professional wordpress hosting in nepal, wordpress business hosting nepal, cheapest wordpress hosting in nepal, wordpress hosting nepal price, buy wordpress hosting in nepal, cheap domain and wordpress hosting in nepal, affordable wordpress hosting nepal, wordpress hosting support in nepal, wordpress migration service nepal, nest nepal support wordpress hosting, 24/7 wordpress hosting nepal, cloud wordpress hosting nepal, wordpress vps hosting nepal, best cloud hosting for wordpress nepal, nest nepal cloud hosting, wordpress domain hosting nepal, wordpress hosting plans nepal, wordpress blog hosting nepal, wordpress reseller hosting nepal, best shared hosting for wordpress nepal, web hosting for wordpress in nepal, migrate wordpress from one host to another, wordpress hosting with free ssl, wordpress hosting with cpanel",
  description:
    "Affordable WordPress hosting in Nepal with 99.99% uptime, free SSL, domain, cPanel & daily backups. Join 15,000+ businesses & sites powered by Nest Nepal today.",
  alternates: {
    canonical: "wordpress-hosting-in-nepal/",
  },
  openGraph: {
    title:
      "Managed WordPress Hosting in Nepal | Grow Your eCommerce | Nest Nepal",
    description:
      "Affordable WordPress hosting in Nepal with 99.99% uptime, free SSL, domain, cPanel & daily backups. Join 15,000+ businesses & sites powered by Nest Nepal today.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "wordpress-hosting-in-nepal/",
  },
};

const page = () => {
  return (
    <div>
      <Header />
      <SEOSchema />
      <SEOScript />
      <Hero />
      <TrustedBy />
      <Star />
      <HostingPlans />
      <AboutStats />
      <PeoplesChoice />
      <Functionality />
      <Testimonials />
      <CustomizedSolution />
    <Comparision />
      <TheNestStandard />
      <Workspace />
      <Guarantee />
      {/* <WebHostingBenefit title={"Benefits of WordPress Hosting"} /> */}
      <WebBenefit title={"Benefits of WordPress Hosting"} />
      <Why />
      <FAQS />
      <Footer />
    </div>
  );
};

export default page;
