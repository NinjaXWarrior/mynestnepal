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
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
