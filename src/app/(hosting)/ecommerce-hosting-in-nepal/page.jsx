import Header from "@/components/layout/header/Header";
import Testimonials from "@/components/home/Testimonials";
import Hero from "./components/Hero";
import Star from "@/components/reusables/Star";
import HostingPlans from "./components/HostingPlans";
import Functionality from "./components/Functionality";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Comparision from "./components/Comparison";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import ImageCards from "./components/ImageCards";
import Guarantee from "@/components/reusables/Guarantee";
// import WebHostingBenefit from "@/components/reusables/WebHostingBenefit";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import Footer from "@/components/layout/footer";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import WebBenefit from "@/components/reusables/WebBenefit";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Fast & Secure Ecommerce Hosting in Nepal | Nest Nepal Cloud",
  keywords:
    "ecommerce hosting in nepal, ecommerce hosting nest nepal, cheapest ecommerce hosting nepal, ecommerce hosting in kathmandu, buy ecommerce hosting nepal, enterprise hosting in nepal, ecommerce hosting sites nepal, enterprise cloud hosting nepal, high load hosting, fastest hosting for online stores nepal, best woocommerce hosting in nepal, ecommerce hosting price nepal, cloud hosting nepal, scalable hosting in nepal, cheapest managed hosting for ecommerce nepal, high speed hosting, ecommerce hosting with free ssl nepal, enterprise hosting providers in nepal, shared cloud hosting ecommerce nepal, best cloud hosting for ecommerce, auto scaling cloud hosting nepal, cloud hosting nepal, cloud hosting service in nepal, nest nepal cloud hosting, best wordpress hosting for ecommerce nepal, best webhosting for small business ecommerce, best hosting for ecommerce, best webshosting plan for ecommerce website, managed enterprise hosting, auto-scaling hosting for high-traffic ecommerce sites.",
  description:
    "Grow your online store with reliable ecommerce hosting in Nepal. Nest Nepal provides free SSL, cPanel, 24/7 support, and scalable WordPress & WooCommerce hosting.",
  alternates: {
    canonical: "ecommerce-hosting-in-nepal/",
  },

  openGraph: {
    title: "Fast & Secure Ecommerce Hosting in Nepal | Nest Nepal Cloud",
    description:
      "Grow your online store with reliable ecommerce hosting in Nepal. Nest Nepal provides free SSL, cPanel, 24/7 support, and scalable WordPress & WooCommerce hosting.",
    images:
      "https://imagedelivery.net/pO9dH1lJbG1aBymg4M2eXA/826c702a-7f83-4ba3-56df-88199d2cbf00/public",
    url: "ecommerce-hosting-in-nepal/",
  },
};

export default async function page() {
  return (
    <>
      <Header />
      <SEOSchema />
      <SEOScript />
      <Hero />
      <Star />
      <HostingPlans />
      <Functionality />
      <Testimonials />
      <CustomizedSolution />
      <Comparision />
      <TheNestStandard />
      <ImageCards />
      <Guarantee />
      {/* <WebHostingBenefit title={"Benefits of eCommerce Hosting"} /> */}
      <WebBenefit title={"Benefits of eCommerce Hosting"} />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
