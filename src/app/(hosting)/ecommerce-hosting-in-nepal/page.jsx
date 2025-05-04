import FAQS from "./components/FAQS";
import NewHero from "./components/Hero";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import ImageCards from "./components/ImageCards";
import HostingPlans from "./components/HostingPlans";
import Comparision from "./components/Comparison";
import Plan from "./components/Plan";

import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Guarantee from "@/components/reusables/Guarantee";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import Testimonials from "@/components/home/Testimonials";
import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import Star from "@/components/reusables/Star";
import Why from "@/components/reusables/Why";
import Functionality from "./components/Functionality";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Best Cloud Hosting for eCommerce in Nepal | Nest Nepal",
  keywords:
    "ecommerce hosting in nepal, ecommerce hosting nest nepal, cheapest ecommerce hosting nepal, ecommerce hosting in kathmandu, buy ecommerce hosting nepal, enterprise hosting in nepal, ecommerce hosting sites nepal, enterprise cloud hosting nepal, high load hosting, fastest hosting for online stores nepal, best woocommerce hosting in nepal, ecommerce hosting price nepal, cloud hosting nepal, scalabale hosting in nepal, cheapest managed hosting for ecommerce nepal, high speed hosting, ecommerce hosting with free ssl nepal, enterprise hosting providers in nepal, shared cloud hosting ecommerce nepal, best cloud hosting for ecommerce, auto scaling cloud hosting nepal, cloud hosting nepal, cloud hosting service in nepal, nest nepal cloud hosting, best wordpress hosting for ecommerce nepal, best webhosting for small business ecommerce, best hosting for ecommerce, free webhosting for ecommerce, best webshosting plan for ecommerce website, managed enterprise hosting, free hosting with cpanel, auto-scaling hosting for high-traffic ecommerce sites",
  description:
    "Grow your business with the best E-commerce hosting in Nepal. With Nest Nepal, you can get scalable cloud servers, cPanel Accounts, and more with affordable pricing.",
  alternates: {
    canonical: "ecommerce-hosting-in-nepal/",
  },

  openGraph: {
    title: "Best Cloud Hosting for eCommerce in Nepal | Nest Nepal",
    description:
      "Grow your business with the best E-commerce hosting in Nepal. With Nest Nepal, you can get scalable cloud servers, cPanel Accounts, and more with affordable pricing.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "ecommerce-hosting-in-nepal/",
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
      <HostingPlans />
      <Functionality />
      <Testimonials />
      <CustomizedSolution />
      <Comparision />
      {/* <Plan /> */}
      <TheNestStandard />
      <ImageCards />
      <Guarantee />
      <WebHostingBenefit title={"Benefits of eCommerce Hosting"} />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
