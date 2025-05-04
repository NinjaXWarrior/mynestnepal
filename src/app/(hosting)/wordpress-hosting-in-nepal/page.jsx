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
import Functionality from "./components/Functionality";

export const metadata = {
  metadataBase: new URL("https://nestnepal.com/"),

  title: "Professional WordPress Hosting Service in Nepal | Nest Nepal",
  keywords:
    "wordpress hosting in nepal, wordpress hosting nest nepal, wordpress hosting in kathmandu, cheapest hosting wordpress nepal, best wordpress hosting for ecommerce nepal, fastest wordpress hosting nepal, free hosting sites for wordpress in nepal, wordpress hosting nepal price, buy wordpress web hosting in nepal, cheap domain and wordpress hosting in nepal, professional wordpress hosting in nepal, best web hosting services for wordpress in nepal, wordpress hosting providers nepal, wordpress hosting solutions nepal, cloud hosting nepal, cloud hosting service in nepal, nest nepal cloud hosting, wordpress hosting support in nepal, wordpress hosting, wordpress domain hosting, managed wordpress hosting, optimised wordpress hosting, wordpress reseller hosting, wordpress blog hosting, wordpress hosting plans, best web hosting for wordpress, best cloud hosting for wordpress, best shared hosting for wordpress, wordpress hosting in vps​, cheap wordpress hosting with free ssl, free wordpress hosting with cpanel,  web hosting wordpress theme, migrate wordpress from one host to another",
  description:
    "Get affordable, faster-than-ever WordPress hosting in Nepal, with free SSL, domain, cPanel, and more. Elevate your website's uptime with Nest Nepal today.",
  alternates: {
    canonical: "wordpress-hosting-in-nepal/",
  },
  openGraph: {
    title: "Professional WordPress Hosting Service in Nepal | Nest Nepal",
    description:
      "Get affordable, faster-than-ever WordPress hosting in Nepal, with free SSL, domain, cPanel, and more. Elevate your website's uptime with Nest Nepal today.",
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
      {/* <Plan /> */}
      <Functionality />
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
