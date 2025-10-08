import React from "react";
import Hero from "./components/Hero";
import Star from "../../../components/reusables/Star";
import HostingPlans from "./components/HostingPlans";
import Functionality from "./components/Functionality";
import Testimonials from "@/components/home/Testimonials";
import CustomizedSolution from "@/components/reusables/CustomizedSolution";
import Comparison from "./components/Comparison";
import TheNestStandard from "@/components/reusables/TheNestStandard";
import Workspace from "./components/Workspace";
import Guarantee from "@/components/reusables/Guarantee";
// import WebHostingBenefit from "@/components/reusables/Webhostingbenefit";
import Why from "@/components/reusables/Why";
import FAQS from "@/components/home/FAQS";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/Header";
import SEOSchema from "./components/SEOSchema";
import SEOScript from "./components/SEOScript";

const page = () => {
  return (
    <div>
      <Header />
      <SEOSchema />
      <SEOScript />
      <Hero />
      <Star />
      <HostingPlans />
      <Functionality />
      <Testimonials />
      <CustomizedSolution />
      <Comparison />
      <TheNestStandard />
      <Workspace />
      <Guarantee />
      {/* <WebHostingBenefit title={"Benefits of Web Hosting"} /> */}
      <Why />
      <FAQS />
      <Footer />
    </div>
  );
};

export default page;
