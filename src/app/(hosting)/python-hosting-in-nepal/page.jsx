import Star from "@/components/reusables/Star";
import Hero from "./components/Hero";
import HostingPlans from "./components/HostingPlans";
import Functionality from "./components/Functionality";
import Testimonials from "@/components/home/Testimonials";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import ImageCards from "./components/ImageCards";
import Guarantee from "@/components/reusables/Guarantee";
import NewBenefit from "./components/NewBenefit";
import Why from "@/components/reusables/Why";
import FAQS from "./components/FAQS";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";
import Comparision from "./components/Comparison";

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
      <ImageCards />
      <Guarantee />
      <NewBenefit />
      <Why />
      <FAQS />
      <Footer />
    </>
  );
}
