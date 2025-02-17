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

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Buy Ecommerce Hosting in Nepal - Nest Nepal",
  keywords:
    "ecommerce hosting in nepal, enterprise hosting in nepal, high load hosting, cloud hosting nepal, scalabale hosting in nepal",
  description:
    "Get eCommerce Hosting in Nepal starting from Rs. 1099/mo with dedicated resources meant for enterprises, free domain name, scalable cloud servers & a cPanel Account.",
  alternates: {
    canonical: "ecommerce-hosting-in-nepal/",
  },

  openGraph: {
    title: "Buy Ecommerce Hosting in Nepal - Nest Nepal",
    description:
      "Get eCommerce Hosting in Nepal starting from Rs. 1099/mo with dedicated resources meant for enterprises, free domain name, scalable cloud servers & a cPanel Account.",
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
      <Testimonials />
      <CustomizedSolution />
      <Comparision />
      <Plan />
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
